# NestJS Backend - Portfolio & Real Estate Management

A NestJS backend application that replicates a Laravel-based portfolio and real estate management system with dynamic role-based permissions, blog management, and polymorphic image uploads.

## Features

- **JWT Authentication** - Secure token-based authentication
- **Dynamic Permissions** - Flexible role-based access control system
- **Blog Management** - Rich text content with slug, tags, and view tracking
- **Portfolio System** - Work experience and skills tracking
- **Real Estate Management** - Property listings with complex pricing
- **Image Uploads** - Polymorphic image uploads with automatic thumbnail generation
- **Rate Limiting** - Built-in request throttling
- **Soft Deletes** - Data recovery on most entities

## Tech Stack

- **NestJS 10** - Progressive Node.js framework
- **TypeORM 0.3** - ORM with PostgreSQL support
- **PostgreSQL** - Primary database
- **JWT** - Authentication strategy
- **Sharp** - Image processing
- **Passport** - Authentication middleware
- **Class Validator** - DTO validation

## Prerequisites

- Node.js 18+
- PostgreSQL 14+
- npm or yarn

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Setup Database

Create a PostgreSQL database:

```bash
createdb nestjs_backend
```

Or using psql:

```sql
CREATE DATABASE nestjs_backend;
```

### 3. Configure Environment

The `.env` file has been created from `.env.example`. Update it with your database credentials:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=your_password
DB_DATABASE=nestjs_backend

JWT_SECRET=your-secret-key-change-this
JWT_EXPIRES_IN=3600
```

### 4. Run Migrations

Generate and run migrations to create database tables:

```bash
# Generate migration from entities
npm run migration:generate -- src/database/migrations/InitialSchema

# Run migrations
npm run migration:run
```

### 5. Start Development Server

```bash
npm run start:dev
```

The API will be available at: http://localhost:3000/api

## API Documentation

### Authentication Endpoints

**Register:**
```bash
POST /api/v1/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "mobile": "09123456789"
}
```

**Login:**
```bash
POST /api/v1/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

**Get Current User:**
```bash
GET /api/v1/auth/me
Authorization: Bearer <your_jwt_token>
```

### Blog Endpoints

**List Blogs:**
```bash
GET /api/v1/blogs?status=published&search=keyword
```

**Get Blog by Slug:**
```bash
GET /api/v1/blogs/slug/my-blog-post
```

**Create Blog (Requires Authentication & Permission):**
```bash
POST /api/v1/blogs
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "title": "My Blog Post",
  "content": "<p>Rich text content here</p>",
  "status": "published",
  "tags": ["nestjs", "typescript"]
}
```

## Project Structure

```
src/
├── main.ts                     # Application entry point
├── app.module.ts               # Root module
├── config/                     # Configuration files
│   └── typeorm.config.ts      # Database configuration
├── common/                     # Shared utilities
│   ├── guards/                # Authentication & authorization guards
│   └── decorators/            # Custom decorators
├── modules/                    # Feature modules
│   ├── auth/                  # Authentication (JWT, login, register)
│   ├── user/                  # User management
│   ├── role/                  # Role management
│   ├── permission/            # Permission management
│   ├── blog/                  # Blog/content management
│   ├── experience/            # Portfolio experiences
│   ├── expertise/             # Skills/technologies
│   ├── image/                 # Image uploads with thumbnails
│   └── real-estate/           # Property management
│       ├── developer/
│       ├── project/
│       ├── property/
│       ├── pricing/
│       ├── financing/
│       └── inquiry/
└── database/
    └── migrations/            # Database migrations
```

## Database Entities

### Core Entities
- **User** - Authentication, roles, permissions
- **Role** - Named roles (e.g., admin, editor)
- **Permission** - Resource-based permissions with actions

### Content Entities
- **Blog** - Posts with rich text, tags, view counts
- **Experience** - Work history
- **Expertise** - Skills and technologies
- **Image** - Polymorphic image uploads

### Real Estate Entities
- **Developer** - Property development companies
- **RealEstateProject** - Development projects
- **Property** - Individual property units
- **PropertyPricing** - Pricing and payment terms
- **FinancingOption** - Bank financing options
- **Inquiry** - Lead management

## Development

### Available Scripts

- `npm run start` - Start production
- `npm run start:dev` - Start development with watch mode
- `npm run start:debug` - Start debug mode
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:e2e` - Run end-to-end tests

### Database Commands

- `npm run migration:generate -- src/database/migrations/MigrationName` - Generate migration
- `npm run migration:create -- src/database/migrations/MigrationName` - Create empty migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert last migration

### Creating New Modules

Use NestJS CLI to scaffold new modules:

```bash
# Generate a complete module
nest g module modules/feature
nest g controller modules/feature
nest g service modules/feature

# Or use the resource generator
nest g resource modules/feature
```

## Permission System

The application uses a dynamic permission system:

1. **Users** have **Roles**
2. **Roles** have **Permissions**
3. **Permissions** define **Resource** + **Actions**

### Example: Protecting a Route

```typescript
@Post()
@UseGuards(JwtAuthGuard, PermissionGuard)
@RequirePermission('blog', 'create')
async create(@Body() dto: CreateBlogDto) {
  return this.blogService.create(dto);
}
```

### Setting Up Permissions

1. Create permission records in the database
2. Assign permissions to roles
3. Assign roles to users
4. User ID 1 is always admin with all permissions

## Image Uploads

Images are handled by the ImageService with automatic thumbnail generation:

```typescript
// Upload an image
await this.imageService.uploadImage(
  file,              // Express.Multer.File
  'Property',        // Entity type
  propertyId         // Entity ID
);
```

Three thumbnail sizes are generated:
- Small: 300px
- Medium: 800px
- Large: 1200px

## Rate Limiting

Three throttle tiers:
- **short**: 10 req/sec (authentication)
- **medium**: 30 req/min (writes)
- **long**: 60 req/min (reads)

## Next Steps

### Complete the Implementation

The entities and core structure are ready. To complete the application:

1. **Create Controllers & Services** for remaining modules:
   - User, Role, Permission management
   - Experience, Expertise management
   - Real Estate modules (Property, Developer, etc.)

2. **Add Validation DTOs** for each module

3. **Implement Business Logic** in services

4. **Add Tests** for controllers and services

5. **Set up Seeders** for initial data (roles, permissions)

6. **Add API Documentation** with Swagger/OpenAPI

### Example: Create User Module

```bash
# Generate the module structure
nest g module modules/user
nest g controller modules/user
nest g service modules/user

# The entity already exists at:
# src/modules/user/entities/user.entity.ts
```

Then follow the Blog module pattern for controllers, services, and DTOs.

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| NODE_ENV | Environment | development |
| PORT | Server port | 3000 |
| DB_HOST | Database host | localhost |
| DB_PORT | Database port | 5432 |
| DB_USERNAME | Database user | postgres |
| DB_PASSWORD | Database password | postgres |
| DB_DATABASE | Database name | nestjs_backend |
| JWT_SECRET | JWT signing secret | (required) |
| JWT_EXPIRES_IN | JWT expiration (seconds) | 3600 |
| UPLOAD_PATH | File upload directory | ./uploads |
| MAX_FILE_SIZE | Max upload size (bytes) | 10485760 |

## Troubleshooting

### Database Connection Issues

Ensure PostgreSQL is running and credentials are correct in `.env`:

```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Test connection
psql -U postgres -d nestjs_backend
```

### Migration Errors

If migrations fail, you can reset:

```bash
# Revert all migrations
npm run migration:revert

# Or drop and recreate database
dropdb nestjs_backend
createdb nestjs_backend
npm run migration:run
```

### Build Errors

Clear dist and node_modules if needed:

```bash
rm -rf dist node_modules
npm install
npm run build
```

## Documentation

- **[Architecture Guide](./docs/CLAUDE.md)** - Comprehensive architecture documentation and development guidelines
- **[Getting Started](./docs/GETTING_STARTED.md)** - Quick start guide with examples and common tasks
- **[API Endpoints](./docs/API_ENDPOINTS.md)** - Complete API documentation for all 75+ endpoints

## License

ISC

## Support

For issues and questions, please create an issue in the repository.
