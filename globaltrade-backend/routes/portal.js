const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const db = require('../config/db');

const router = express.Router();

// Apply the auth middleware to all routes below this line
router.use(authMiddleware);

// Helper function to get status class for shipments
const getShipmentStatusClass = (status) => {
  switch (status.toLowerCase()) {
    case 'in transit': return 'bg-blue-100 text-blue-800';
    case 'customs clearance': return 'bg-orange-100 text-orange-800';
    case 'delivered': return 'bg-green-100 text-green-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

// Helper function to get status class for invoices
const getInvoiceStatusClass = (status) => {
  switch (status.toLowerCase()) {
    case 'paid': return 'bg-green-100 text-green-800';
    case 'pending': return 'bg-yellow-100 text-yellow-800';
    case 'overdue': return 'bg-red-100 text-red-800';
    default: return 'bg-gray-100 text-gray-800';
  }
};

// GET /api/portal/shipments
router.get('/shipments', async (req, res) => {
  try {
    const userId = req.user.userId;
    const [shipments] = await db.execute(
      'SELECT id, shipment_number, destination, status FROM shipments WHERE user_id = ?',
      [userId]
    );

    if (shipments.length === 0) {
      return res.json([]);
    }

    const shipmentIds = shipments.map(s => s.id);
    const [events] = await db.query(
      'SELECT shipment_id, title, DATE_FORMAT(event_date, "%d %b %Y") as date, is_active FROM shipment_events WHERE shipment_id IN (?) ORDER BY sort_order ASC',
      [shipmentIds]
    );

    const shipmentsWithTimelines = shipments.map(shipment => ({
      id: shipment.shipment_number,
      destination: shipment.destination,
      status: shipment.status,
      statusClass: getShipmentStatusClass(shipment.status),
      timeline: events
        .filter(event => event.shipment_id === shipment.id)
        .map(e => ({ title: e.title, date: e.date || '', active: !!e.is_active }))
    }));

    res.json(shipmentsWithTimelines);

  } catch (error) {
    console.error('Error fetching shipments:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/portal/invoices
router.get('/invoices', async (req, res) => {
  try {
    const userId = req.user.userId;

    // Fetch invoices based on user's shipments
    const [invoices] = await db.execute(
      `SELECT
        CONCAT('INV-', s.id) as id,
        DATE_FORMAT(s.created_at, '%d %b %Y') as date,
        CONCAT('$', FORMAT(150.00 + (s.id * 25.50), 2)) as amount,
        CASE
          WHEN s.status = 'Delivered' THEN 'Paid'
          WHEN DATEDIFF(NOW(), s.created_at) > 30 THEN 'Overdue'
          ELSE 'Pending'
        END as status
      FROM shipments s
      WHERE s.user_id = ?
      ORDER BY s.created_at DESC`,
      [userId]
    );

    const invoicesWithClass = invoices.map(invoice => ({
      ...invoice,
      statusClass: getInvoiceStatusClass(invoice.status)
    }));

    res.json(invoicesWithClass);
  } catch (error) {
    console.error('Error fetching invoices:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/portal/quotations
router.get('/quotations', async (req, res) => {
  try {
    const userId = req.user.userId;
    const [quotations] = await db.execute(
      'SELECT id, product_name, quantity, destination, specifications, status, DATE_FORMAT(request_date, "%d %b %Y") as date FROM quotation_requests WHERE user_id = ? ORDER BY request_date DESC',
      [userId]
    );
    res.json(quotations);
  } catch (error) {
    console.error('Error fetching quotations:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/portal/quotations
router.post('/quotations', async (req, res) => {
  try {
    const userId = req.user.userId;
    const { productName, quantity, destination, specifications } = req.body;

    if (!productName || !quantity || !destination) {
      return res.status(400).json({ message: 'Product Name, Quantity, and Destination are required.' });
    }

    const [result] = await db.execute(
      'INSERT INTO quotation_requests (user_id, product_name, quantity, destination, specifications) VALUES (?, ?, ?, ?, ?)',
      [userId, productName, quantity, destination, specifications]
    );

    const newQuotation = {
      id: result.insertId,
      product_name: productName,
      quantity: quantity,
      destination: destination,
      specifications: specifications,
      status: 'Pending',
      date: new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric' }).replace(/ /g, ' ')
    };

    res.status(201).json(newQuotation);

  } catch (error) {
    console.error('Error creating quotation:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// GET /api/portal/recommendations
router.get('/recommendations', async (req, res) => {
  try {
    // In a real application, this would involve complex logic
    // based on user's trade history, product popularity, etc.
    const mockRecommendations = [
      { id: 1, name: 'Premium Cotton Fabric Rolls', description: 'High-quality cotton for textile industry.', image_url: 'product1.jpg' },
      { id: 2, name: 'Industrial Grade Chemicals', description: 'Chemicals for manufacturing processes.', image_url: 'product2.jpg' },
      { id: 3, name: 'Electronic Components', description: 'Various electronic parts for assembly.', image_url: 'product3.jpg' },
    ];
    res.json(mockRecommendations);
  } catch (error) {
    console.error('Error fetching recommendations:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

// POST /api/portal/shipments/:shipmentNumber/status (TEST ENDPOINT)
router.post('/shipments/:shipmentNumber/status', async (req, res) => {
    const { shipmentNumber } = req.params;
    const { status } = req.body;
    const { io, connectedUsers } = req; // Get io and connectedUsers from the request

    if (!status) {
        return res.status(400).json({ message: 'Status is required.' });
    }

    try {
        // Get the shipment to verify ownership and get its ID
        const [shipments] = await db.execute('SELECT id, user_id FROM shipments WHERE shipment_number = ?', [shipmentNumber]);
        const shipment = shipments[0];

        if (!shipment || shipment.user_id !== req.user.userId) {
            return res.status(404).json({ message: 'Shipment not found or you do not have permission to update it.' });
        }
        const shipmentId = shipment.id;
        const userId = shipment.user_id;

        // --- Perform DB Updates ---
        // 1. Update main status
        await db.execute('UPDATE shipments SET status = ? WHERE id = ?', [status, shipmentId]);
        // 2. Deactivate all timeline events for this shipment
        await db.execute('UPDATE shipment_events SET is_active = false WHERE shipment_id = ?', [shipmentId]);
        // 3. Activate the new timeline event that matches the new status
        await db.execute('UPDATE shipment_events SET is_active = true WHERE shipment_id = ? AND title = ?', [shipmentId, status]);

        // --- Fetch the complete updated object ---
        const [updatedShipments] = await db.execute(
            'SELECT id, shipment_number, destination, status FROM shipments WHERE id = ?',
            [shipmentId]
        );
        const [events] = await db.query(
            'SELECT shipment_id, title, DATE_FORMAT(event_date, \"%d %b %Y\") as date, is_active FROM shipment_events WHERE shipment_id = ? ORDER BY sort_order ASC',
            [shipmentId]
        );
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

        res.json({ success: true, message: `Shipment ${shipmentNumber} status updated to ${status}.` });

    } catch (error) {
        console.error('Error updating shipment status:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

const PDFDocument = require('pdfkit');

// GET /api/portal/invoices/:id - Get a single invoice as PDF
router.get('/invoices/:id', async (req, res) => {
  try {
    const userId = req.user.userId;
    const invoiceId = req.params.id;
    const shipmentId = parseInt(invoiceId.replace('INV-', ''));

    if (isNaN(shipmentId)) {
      return res.status(400).json({ message: 'Invalid invoice ID format.' });
    }

    // Verify the user has access to this shipment/invoice
    const [shipments] = await db.execute(
      'SELECT s.id, s.shipment_number, s.destination, s.status, u.name as user_name FROM shipments s JOIN users u ON s.user_id = u.id WHERE s.id = ? AND s.user_id = ?',
      [shipmentId, userId]
    );

    const shipment = shipments[0];

    if (!shipment) {
      return res.status(404).json({ message: 'Invoice not found or you do not have permission to view it.' });
    }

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

module.exports = router;
