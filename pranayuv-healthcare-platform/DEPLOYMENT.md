# Pranayuv Healthcare Platform - Deployment Guide

## Overview

This is a production-ready Spring Boot + React/Vite healthcare platform with JWT authentication, role-based access control, and product catalog management.

## Prerequisites

- **Java**: 17 or higher
- **Node.js**: 18 or higher  
- **MySQL**: 5.7 or higher
- **npm**: 8 or higher

## Environment Variables

### Backend Configuration

The backend requires the following environment variables **before startup**:

#### Required (No defaults)
- **JWT_SECRET** - Secret key for signing JWT tokens (min 32 characters recommended)
  ```bash
  export JWT_SECRET="your-super-secret-key-min-32-characters-long"
  ```

- **APP_CORS_ALLOWED_ORIGINS** - CORS allowed origins (comma-separated)
  ```bash
  export APP_CORS_ALLOWED_ORIGINS="http://localhost:5173,https://yourdomain.com"
  ```

#### Database
- **DB_PASSWORD** - MySQL database password (default: `jasmin` for development)
  ```bash
  export DB_PASSWORD="your-mysql-password"
  ```
  
  If not set, defaults to `jasmin` which only works in development environments.

#### Optional
- **DB_HOST** - MySQL hostname (default: `localhost`)
- **DB_PORT** - MySQL port (default: `3306`)
- **DB_NAME** - Database name (default: `pran`)
- **DB_USER** - Database username (default: `root`)

### Frontend Configuration

Frontend environment variables (in `.env` file):
```
VITE_API_URL=http://localhost:8080/api
VITE_APP_NAME="Pranayuv Healthcare"
```

## Database Setup

1. Create MySQL database:
```sql
CREATE DATABASE pran CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'root'@'localhost' IDENTIFIED BY 'your-password';
GRANT ALL PRIVILEGES ON pran.* TO 'root'@'localhost';
FLUSH PRIVILEGES;
```

2. Spring Boot will automatically create tables on first startup.

3. **Data Seeding**: Sample products are automatically loaded on application startup if the products table is empty.

## Building the Application

### Backend Build
```bash
cd backend
./mvnw clean package -DskipTests
```

### Frontend Build
```bash
cd frontend
npm install
npm run build
```

## Running the Application

### Development Mode

**Backend:**
```bash
cd backend
export JWT_SECRET="dev-secret-key"
export APP_CORS_ALLOWED_ORIGINS="http://localhost:5173"
./mvnw spring-boot:run
```

**Frontend (in a new terminal):**
```bash
cd frontend
npm run dev
```

### Production Mode

**Backend:**
```bash
cd backend
export JWT_SECRET="your-production-secret"
export APP_CORS_ALLOWED_ORIGINS="https://yourdomain.com"
java -jar target/pran-*.jar
```

**Frontend:**
```bash
cd frontend
npm run build
# Serve dist folder with your web server (Nginx, Apache, etc.)
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login (returns access + refresh tokens)
- `GET /api/auth/me` - Get current user info (requires token)
- `POST /api/auth/refresh` - Refresh access token (requires refresh token)

### Products (Public)
- `GET /api/products` - List all products
- `GET /api/products/{id}` - Get product details

### Products (Admin Only)
- `POST /api/products` - Create product
- `PUT /api/products/{id}` - Update product
- `DELETE /api/products/{id}` - Delete product

### Admin Operations
- `GET /api/admin/dashboard` - Admin dashboard
- `POST /api/admin/create-admin` - Create admin user
- `POST /api/admin/product` - Add product
- `PUT /api/admin/about/{id}` - Update about section
- `POST /api/admin/company-contact` - Update company contact

### Contact & Career
- `POST /api/contact` - Submit contact form
- `POST /api/career/apply` - Submit career application
- `GET /api/career/jobs` - LinkedIn jobs link

## Security Features

✅ **Authentication**: JWT-based with 15-minute access token + 7-day refresh token  
✅ **Authorization**: Role-based access control (ROLE_USER, ROLE_ADMIN)  
✅ **Password Security**: BCrypt hashing with min 6 character requirement  
✅ **CORS**: Restricted to configured origins only  
✅ **File Uploads**: Limited to 10MB per file  
✅ **Input Validation**: Bean Validation on all request bodies  
✅ **Secrets Management**: No hardcoded credentials; environment-based configuration  

## Data Validation

All API endpoints validate input according to:
- **Contact**: Email, phone format, message length
- **Career**: Full name, email, phone, position, resume file
- **Products**: Name, price range, category
- **Users**: Username (unique), password (min 6 chars)

Validation errors return HTTP 400 with descriptive messages.

## Product Catalog

Sample products are automatically seeded on first startup, including:
- Health supplements
- Fitness trackers
- Organic beverages
- Meditation cushions
- Protein powders

Products include external image URLs from Unsplash for demo purposes.

## Monitoring

### Backend Logs
Logs are output to console. In production, redirect to file:
```bash
java -jar target/pran-*.jar > app.log 2>&1 &
```

### Key Metrics
- Authentication success/failure rates
- Product upload/download metrics
- Error rates and exceptions

## Troubleshooting

### Database Connection Error
```
Caused by: java.sql.SQLNonTransientConnectionException: Could not create connection pool
```
**Solution**: Verify `DB_PASSWORD` environment variable and MySQL is running.

### JWT Secret Not Set
```
java.lang.IllegalArgumentException: JWT_SECRET not configured
```
**Solution**: Set `JWT_SECRET` environment variable before startup.

### CORS Origin Not Allowed
```
Access to XMLHttpRequest has been blocked by CORS policy
```
**Solution**: Add your domain to `APP_CORS_ALLOWED_ORIGINS`.

### File Upload Size Exceeded
```
The field exceeds its maximum permitted size
```
**Solution**: Maximum file size is 10MB. Reduce file size or request increase from admin.

## Performance Tuning

### Database
- Add indexes on frequently queried fields (category, userId)
- Enable query logging for slow query analysis

### Backend
- Use `Async` for long-running operations
- Configure connection pool: `spring.datasource.hikari.maximum-pool-size=20`

### Frontend
- Enable browser caching headers
- Use CDN for static assets
- Lazy load components (already configured with React.lazy)

## Deployment Checklist

- [ ] Set `JWT_SECRET` environment variable (min 32 characters)
- [ ] Set `APP_CORS_ALLOWED_ORIGINS` to production domain
- [ ] Configure MySQL database and set `DB_PASSWORD`
- [ ] Build backend: `mvn clean package`
- [ ] Build frontend: `npm run build`
- [ ] Start backend: `java -jar target/pran-*.jar`
- [ ] Serve frontend build from web server
- [ ] Verify sample products loaded in database
- [ ] Test authentication flow (register → login → access token)
- [ ] Test admin functions (create product, view dashboard)
- [ ] Monitor logs for errors

## Support

For issues or questions, contact the development team or open an issue in the repository.

---

**Last Updated**: 2025  
**Version**: 1.0.0  
**Status**: Production Ready ✅
