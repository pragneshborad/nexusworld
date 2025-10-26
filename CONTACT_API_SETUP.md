# Contact API Setup Guide

## Overview
The contact form has been made dynamic with API integration, email functionality, and MySQL database storage.

## Database Setup

### 1. Create the Database Table
Run the SQL script to create the contacts table:

```bash
# Using MySQL command line
mysql -u root -p nexusworld < globaltrade-backend/database/contacts.sql

# Or using phpMyAdmin
# Import the file: globaltrade-backend/database/contacts.sql
```

The table structure includes:
- `id` - Auto-increment primary key
- `name` - Contact person's name
- `email` - Contact email
- `company` - Company name (optional)
- `subject` - Message subject
- `message` - Message content
- `status` - Status tracking (new, read, replied, archived)
- `created_at` - Timestamp of submission
- `updated_at` - Last update timestamp

## Backend Setup

### 1. Email Configuration
Update the `.env` file in `globaltrade-backend/`:

```env
# Email Configuration
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
ADMIN_EMAIL=admin@globaltrade.com
```

### For Gmail:
1. Enable 2-Factor Authentication on your Google account
2. Generate an App Password: https://myaccount.google.com/apppasswords
3. Use the generated app password in `EMAIL_PASSWORD`

### For Other Email Providers:
Update the transporter configuration in `routes/contact.js`:
```javascript
const transporter = nodemailer.createTransport({
  host: 'smtp.example.com',
  port: 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD
  }
});
```

### 2. Start Backend Server
```bash
cd globaltrade-backend
npm start
# or for development with auto-reload
npm run dev
```

The backend will run on `http://localhost:3001`

## Frontend Setup

### 1. Environment Configuration
Update `angular-globaltrade/src/environments/environment.ts` if needed:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3001/api'
};
```

### 2. Start Angular App
```bash
cd angular-globaltrade
npm start
```

## API Endpoints

### POST /api/contact
Submits contact form, saves to database, and sends emails

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "company": "Acme Corp",
  "subject": "Inquiry about services",
  "message": "I would like to know more about your services."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you for contacting us! We will get back to you soon."
}
```

### GET /api/contact
Get all contact submissions with pagination

**Query Parameters:**
- `status` (optional) - Filter by status: new, read, replied, archived
- `limit` (optional, default: 50) - Number of records per page
- `offset` (optional, default: 0) - Offset for pagination

**Example:**
```
GET /api/contact?status=new&limit=10&offset=0
```

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "company": "Acme Corp",
      "subject": "Inquiry about services",
      "message": "I would like to know more...",
      "status": "new",
      "created_at": "2025-10-01T10:30:00.000Z",
      "updated_at": "2025-10-01T10:30:00.000Z"
    }
  ],
  "total": 25,
  "limit": 10,
  "offset": 0
}
```

### GET /api/contact/:id
Get a single contact submission by ID

**Response:**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "company": "Acme Corp",
    "subject": "Inquiry about services",
    "message": "I would like to know more...",
    "status": "new",
    "created_at": "2025-10-01T10:30:00.000Z",
    "updated_at": "2025-10-01T10:30:00.000Z"
  }
}
```

### PATCH /api/contact/:id
Update contact status

**Request Body:**
```json
{
  "status": "read"
}
```

**Valid statuses:** new, read, replied, archived

**Response:**
```json
{
  "success": true,
  "message": "Contact status updated successfully"
}
```

### DELETE /api/contact/:id
Delete a contact submission

**Response:**
```json
{
  "success": true,
  "message": "Contact deleted successfully"
}
```

## Features Implemented

1. **Dynamic Contact Form**
   - Two-way data binding with ngModel
   - Form validation with visual feedback
   - Loading state during submission
   - Success/Error message display

2. **Database Storage (MySQL)**
   - Saves all contact submissions to database
   - Status tracking (new, read, replied, archived)
   - Automatic timestamps
   - Indexed fields for better performance

3. **Email Functionality**
   - Sends email to admin with contact details
   - Sends confirmation email to user
   - Professional HTML email templates
   - Error handling
   - Continues even if DB save fails

4. **Complete API**
   - POST - Submit new contact
   - GET - Retrieve all contacts with filtering & pagination
   - GET by ID - Retrieve single contact
   - PATCH - Update contact status
   - DELETE - Remove contact
   - Input validation
   - CORS enabled
   - Error handling

## Testing the Contact Form

### 1. Setup Database
```bash
# Login to MySQL
mysql -u root -p

# Create database if not exists
CREATE DATABASE IF NOT EXISTS nexusworld;

# Import the contacts table
USE nexusworld;
SOURCE /opt/lampp/htdocs/angular-globaltrade-complete/globaltrade-backend/database/contacts.sql;

# Verify table creation
SHOW TABLES;
DESCRIBE contacts;
```

### 2. Test Contact Submission
1. Start both backend and frontend servers
2. Navigate to the Contact page
3. Fill in the form with valid data
4. Submit and check:
   - Success message appears
   - Data saved in database (check `contacts` table)
   - Admin receives notification email
   - User receives confirmation email
   - Form resets after successful submission

### 3. Test API Endpoints
```bash
# Get all contacts
curl http://localhost:3001/api/contact

# Get contacts with filtering
curl "http://localhost:3001/api/contact?status=new&limit=10"

# Get single contact
curl http://localhost:3001/api/contact/1

# Update contact status
curl -X PATCH http://localhost:3001/api/contact/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "read"}'

# Delete contact
curl -X DELETE http://localhost:3001/api/contact/1
```

## Troubleshooting

**Database errors:**
- Verify the contacts table exists: `SHOW TABLES;`
- Check database credentials in .env file
- Ensure MySQL server is running
- Review backend console for database errors

**Email not sending:**
- Verify EMAIL_USER and EMAIL_PASSWORD in .env
- Check email service configuration
- Review backend console for errors
- Note: Form submission continues even if email fails

**CORS errors:**
- Ensure backend CORS is properly configured
- Check API URL in environment files

**Form not submitting:**
- Open browser console for errors
- Verify backend server is running
- Check network tab for API calls
- Verify database connection is working
