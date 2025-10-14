# Global Trade Application

This project is a full-stack web application consisting of an Angular frontend and a Node.js (Express) backend.

## Project Structure

- `angular-globaltrade/`: Contains the Angular frontend application.
- `globaltrade-backend/`: Contains the Node.js backend API.

## Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (which includes npm)
- [Angular CLI](https://angular.io/cli) (`npm install -g @angular/cli`)
- A MySQL database server (like the one provided by XAMPP/LAMPP)

---

## Backend Setup (`globaltrade-backend`)

The backend is a Node.js application that connects to a MySQL database.

### 1. Navigate to the Backend Directory

```bash
cd globaltrade-backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

1.  Make sure your MySQL server is running.
2.  Create a new database (e.g., `globaltrade`).
3.  Import the provided SQL files into your new database to set up the necessary tables and seed initial data. You can use a tool like phpMyAdmin or the MySQL command line. The files are in the `database/` directory:
    - `users.sql`
    - `products.sql`
    - `contacts.sql`
    - `portal_tables.sql`
    - `portal_mock_data.sql`

### 4. Configure Environment Variables

1.  Create a `.env` file in the `globaltrade-backend/` directory.
2.  Add the following configuration, replacing the placeholder values with your actual database credentials:

    ```
    DB_HOST=localhost
    DB_USER=your_mysql_user
    DB_PASSWORD=your_mysql_password
    DB_NAME=globaltrade
    JWT_SECRET=your_jwt_secret_key
    ```

### 5. Run the Backend Server

```bash
npm start
```

The API server will start, typically on port 3000.

---

## Frontend Setup (`angular-globaltrade`)

The frontend is an Angular application.

### 1. Navigate to the Frontend Directory

```bash
cd angular-globaltrade
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Frontend Development Server

```bash
ng serve
```

Navigate to `http://localhost:4200/` in your browser. The application will be running and will make requests to the backend API.

---

## Building for Production

To deploy the application, you need to build the frontend and run the backend on a server.

### 1. Build the Angular Application

From the `angular-globaltrade/` directory, run:

```bash
ng build --configuration production
```

This will create a `dist/angular-globaltrade/` directory containing the optimized, static frontend files.

### 2. Prepare the Backend

The backend does not require a "build" step. You just need to run the Node.js server in a production environment.

---

## How to Make the Project Live (Deployment)

Here is a general guide to deploying the application on a production server (e.g., a VPS or a cloud instance).

### 1. Server Setup

- You'll need a server with Node.js and a web server (like Nginx or Apache) installed.
- You'll also need a production MySQL database.

### 2. Deploy the Backend

1.  Copy the entire `globaltrade-backend/` directory to your server.
2.  Install dependencies: `npm install --production`.
3.  Set up the `.env` file with your production database credentials.
4.  Use a process manager like **PM2** to run the Node.js server continuously.
    - Install PM2: `npm install -g pm2`
    - Start the server: `pm2 start server.js --name globaltrade-api`

### 3. Deploy the Frontend

1.  Copy the contents of the `angular-globaltrade/dist/angular-globaltrade/` directory (the build artifacts) to the public web root on your server (e.g., `/var/www/html`).

### 4. Configure the Web Server (Nginx Example)

You need to configure your web server to do two things:
1.  Serve the static Angular files.
2.  Proxy API requests from the frontend (e.g., `/api/...`) to the running Node.js backend server (on port 3000).

Here is an example Nginx server block configuration:

```nginx
server {
    listen 80;
    server_name your_domain.com;

    # Path to your built Angular files
    root /var/www/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Proxy API requests to the backend
    location /api/ {
        proxy_pass http://localhost:3000/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

After setting this up, restart your web server. Your application should now be live at `your_domain.com`.
# nexusworld
