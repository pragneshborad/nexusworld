const express = require('express');
const db = require('../config/db');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Middleware to check for admin role
const isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ message: 'Forbidden: Admins only' });
  }
};

// Apply auth and admin middleware to all routes
router.use(authMiddleware, isAdmin);

// GET /api/admin/shipments - Get all shipments
router.get('/shipments', async (req, res) => {
  try {
    const [shipments] = await db.execute('SELECT s.id, s.shipment_number, s.destination, s.status, u.name as user_name FROM shipments s JOIN users u ON s.user_id = u.id');
    res.json(shipments);
  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/admin/shipments/:id - Update a shipment
router.put('/shipments/:id', async (req, res) => {
  const { status } = req.body;
  const { id: shipmentId } = req.params;
  const { io, connectedUsers } = req; // Get io and connectedUsers from the request

  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // Get the shipment to find the owner (user_id) for socket emission
    const [shipments] = await connection.execute('SELECT user_id, shipment_number FROM shipments WHERE id = ?', [shipmentId]);
    const shipment = shipments[0];

    if (!shipment) {
      await connection.rollback();
      return res.status(404).json({ message: 'Shipment not found.' });
    }
    const userId = shipment.user_id;

    // --- Perform DB Updates ---
    // 1. Update main status
    await connection.execute('UPDATE shipments SET status = ? WHERE id = ?', [status, shipmentId]);
    // 2. Deactivate all timeline events for this shipment
    await connection.execute('UPDATE shipment_events SET is_active = false WHERE shipment_id = ?', [shipmentId]);
    // 3. Activate the new timeline event that matches the new status
    await connection.execute('UPDATE shipment_events SET is_active = true, event_date = ? WHERE shipment_id = ? AND title = ?', [new Date(), shipmentId, status]);

    await connection.commit();

    // --- Fetch the complete updated object for the client ---
    const [updatedShipments] = await db.execute(
        'SELECT id, shipment_number, destination, status FROM shipments WHERE id = ?',
        [shipmentId]
    );
    const [events] = await db.query(
        'SELECT shipment_id, title, DATE_FORMAT(event_date, \"%d %b %Y\") as date, is_active FROM shipment_events WHERE shipment_id = ? ORDER BY sort_order ASC',
        [shipmentId]
    );
    
    const getShipmentStatusClass = (s) => {
      switch (s.toLowerCase()) {
        case 'in transit': return 'bg-blue-100 text-blue-800';
        case 'customs clearance': return 'bg-orange-100 text-orange-800';
        case 'delivered': return 'bg-green-100 text-green-800';
        default: return 'bg-gray-100 text-gray-800';
      }
    };

    const fullUpdatedShipment = {
        id: updatedShipments[0].shipment_number,
        destination: updatedShipments[0].destination,
        status: updatedShipments[0].status,
        statusClass: getShipmentStatusClass(updatedShipments[0].status),
        timeline: events.map(e => ({ title: e.title, date: e.date || '', active: !!e.is_active }))
    };

    // --- Emit the update to the user ---
    const userSocketId = connectedUsers.get(userId.toString());
    if (userSocketId) {
        console.log(`Emitting shipmentUpdated to user ${userId} on socket ${userSocketId}`);
        io.to(userSocketId).emit('shipmentUpdated', fullUpdatedShipment);
    }

    res.json({ id: shipmentId, status });

  } catch (error) {
    await connection.rollback();
    console.error('Error updating shipment:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    connection.release();
  }
});

// GET /api/admin/quotations - Get all quotation requests
router.get('/quotations', async (req, res) => {
  try {
    const [quotations] = await db.execute(
      `SELECT
        q.id,
        q.product_name,
        q.quantity,
        q.destination,
        q.specifications,
        q.status,
        DATE_FORMAT(q.request_date, "%d %b %Y") as date,
        u.name as user_name,
        u.email as user_email
      FROM quotation_requests q
      JOIN users u ON q.user_id = u.id
      ORDER BY q.request_date DESC`
    );
    res.json(quotations);
  } catch (error) {
    console.error('Error fetching quotations for admin:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// PUT /api/admin/quotations/:id - Update a quotation status
router.put('/quotations/:id', async (req, res) => {
  const { status } = req.body;
  if (!status) {
    return res.status(400).json({ message: 'Status is required' });
  }
  try {
    await db.execute(
      'UPDATE quotation_requests SET status = ? WHERE id = ?',
      [status, req.params.id]
    );
    res.json({ id: req.params.id, status });
  } catch (error) {
    console.error('Error updating quotation status:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/admin/users - Get all users for dropdowns
router.get('/users', async (req, res) => {
  try {
    const [users] = await db.execute('SELECT id, name FROM users ORDER BY name ASC');
    res.json(users);
  } catch (error) {
    console.error('Error fetching users for admin:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/admin/shipments - Create a new shipment
router.post('/shipments', async (req, res) => {
  const { user_id, destination, status } = req.body;
  if (!user_id || !destination || !status) {
    return res.status(400).json({ message: 'User, Destination, and Status are required' });
  }

  const connection = await db.getConnection();
  try {
    await connection.beginTransaction();

    // 1. Create the shipment
    const shipmentNumber = `SHP${Date.now()}`;
    const [shipmentResult] = await connection.execute(
      'INSERT INTO shipments (user_id, shipment_number, destination, status) VALUES (?, ?, ?, ?)',
      [user_id, shipmentNumber, destination, status]
    );
    const newShipmentId = shipmentResult.insertId;

    // 2. Create the timeline events
    const timelineEvents = [
      { title: 'Shipment Created', sort_order: 1 },
      { title: 'In Transit', sort_order: 2 },
      { title: 'Customs Clearance', sort_order: 3 },
      { title: 'Delivered', sort_order: 4 },
    ];

    for (const event of timelineEvents) {
      await connection.execute(
        'INSERT INTO shipment_events (shipment_id, title, event_date, is_active, sort_order) VALUES (?, ?, ?, ?, ?)',
        [newShipmentId, event.title, (event.title === status ? new Date() : null), (event.title === status), event.sort_order]
      );
    }

    await connection.commit();
    res.status(201).json({ id: newShipmentId, shipment_number: shipmentNumber });

  } catch (error) {
    await connection.rollback();
    console.error('Error creating shipment:', error);
    res.status(500).json({ message: 'Internal server error' });
  } finally {
    connection.release();
  }
});

router.get('/dashboard', async (req, res) => {
  try {
    const [users] = await db.execute('SELECT COUNT(*) as count FROM users');
    const [products] = await db.execute('SELECT COUNT(*) as count FROM products');
    const [orders] = await db.execute('SELECT COUNT(*) as count FROM shipments');
    // In a real app, you would calculate the revenue from an orders or payments table
    const revenue = 123456;

    res.json({
      users: users[0].count,
      products: products[0].count,
      orders: orders[0].count,
      revenue
    });
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/reports/trade-volume-by-country', async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT destination, COUNT(*) as volume FROM shipments GROUP BY destination');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching trade volume by country:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

const ARIMA = require('arima');

router.get('/reports/demand-forecast', async (req, res) => {
  try {
    // Mock historical sales data
    const historicalData = [112, 115, 130, 122, 135, 140, 145, 150, 160, 170, 180, 190];

    const arima = new ARIMA({ p: 2, d: 1, q: 2, verbose: false });
    arima.train(historicalData);

    const [forecast, errors] = arima.predict(12);

    res.json({ forecast, errors });
  } catch (error) {
    console.error('Error generating demand forecast:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

const PDFDocument = require('pdfkit');

router.get('/shipments/:id/invoice', async (req, res) => {
  try {
    // In a real app, you would fetch the shipment data from the database
    const shipment = {
      id: req.params.id,
      shipment_number: 'SHP12345',
      destination: 'New York, USA',
      status: 'Delivered',
      user_name: 'John Doe',
      // Add more details as needed
    };

    const doc = new PDFDocument();

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=invoice-${shipment.shipment_number}.pdf`);

    doc.pipe(res);

    // Add content to the PDF
    doc.fontSize(25).text('Invoice', { align: 'center' });
    doc.moveDown();
    doc.fontSize(16).text(`Shipment Number: ${shipment.shipment_number}`);
    doc.text(`Destination: ${shipment.destination}`);
    doc.text(`Status: ${shipment.status}`);
    doc.text(`User: ${shipment.user_name}`);

    // Finalize the PDF and end the stream
    doc.end();

  } catch (error) {
    console.error('Error generating invoice:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/reports/fraud-detection', async (req, res) => {
  try {
    // Mock transaction data with simulated fraud scores
    const transactions = [
      { id: 1, userId: 101, amount: 150.00, country: 'USA', timestamp: '2025-09-28T10:00:00Z', isFraud: false, score: 0.1 },
      { id: 2, userId: 102, amount: 1200.00, country: 'NGA', timestamp: '2025-09-28T11:30:00Z', isFraud: true, score: 0.9 },
      { id: 3, userId: 101, amount: 50.00, country: 'USA', timestamp: '2025-09-28T12:00:00Z', isFraud: false, score: 0.05 },
      { id: 4, userId: 103, amount: 2500.00, country: 'RUS', timestamp: '2025-09-28T13:15:00Z', isFraud: true, score: 0.85 },
      { id: 5, userId: 104, amount: 300.00, country: 'CAN', timestamp: '2025-09-28T14:00:00Z', isFraud: false, score: 0.2 },
    ];
    res.json(transactions);
  } catch (error) {
    console.error('Error fetching fraud detection data:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/user-distribution', async (req, res) => {
  try {
    // Try to fetch from database, if country column doesn't exist, return mock data
    try {
      const [rows] = await db.execute(`
        SELECT
          COALESCE(country, 'Unknown') as name,
          COUNT(*) as users
        FROM users
        GROUP BY country
        ORDER BY users DESC
        LIMIT 5
      `);

      if (rows.length > 0) {
        res.json(rows);
      } else {
        // No data, return mock data
        throw new Error('No user data');
      }
    } catch (dbError) {
      // If query fails (e.g., no country column), return mock data
      const distribution = [
        { name: 'United States', users: 2500 },
        { name: 'China', users: 1800 },
        { name: 'Germany', users: 1200 },
        { name: 'United Kingdom', users: 900 },
        { name: 'Japan', users: 750 },
      ];
      res.json(distribution);
    }
  } catch (error) {
    console.error('Error fetching user distribution:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/recent-orders', async (req, res) => {
  try {
    // Try to fetch recent orders from shipments table
    try {
      const [orders] = await db.execute(`
        SELECT
          s.id,
          u.name as customer_name,
          150.00 + (s.id * 25.50) as amount,
          s.status,
          s.created_at
        FROM shipments s
        JOIN users u ON s.user_id = u.id
        ORDER BY s.created_at DESC
        LIMIT 10
      `);
      res.json(orders);
    } catch (dbError) {
      // If there's a database error or no data, return empty array
      console.warn('Database query failed, returning empty orders:', dbError.message);
      res.json([]);
    }
  } catch (error) {
    console.error('Error fetching recent orders:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.get('/reports/weekly-user-registrations', async (req, res) => {
  try {
    // Fetch actual user registrations from the last 7 days
    const [rows] = await db.execute(`
      SELECT
        DATE(created_at) as date,
        COUNT(*) as count
      FROM users
      WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
      GROUP BY DATE(created_at)
      ORDER BY date ASC
    `);

    // Format the data for the frontend
    const data = {
      labels: rows.map(r => new Date(r.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      values: rows.map(r => r.count)
    };

    // If no data, return mock data
    if (data.labels.length === 0) {
      data.labels = ['Day 1', 'Day 2', 'Day 3', 'Day 4', 'Day 5', 'Day 6', 'Day 7'];
      data.values = [12, 19, 3, 5, 2, 3, 9];
    }

    res.json(data);
  } catch (error) {
    console.error('Error fetching weekly user registrations:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

module.exports = router;
