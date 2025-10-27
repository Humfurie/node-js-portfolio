# Getting Started

Your NestJS backend equivalent to the Laravel-React application is ready! Here's what has been created and how to get started.

## What's Been Created

### ✅ Complete Project Structure
- **18 TypeORM Entities** with all relationships matching the Laravel models
- **Authentication Module** with JWT strategy (login, register, refresh, logout)
- **Authorization System** with dynamic permissions (roles, permissions, guards)
- **Blog Module** with full CRUD operations as an example
- **Image Service** with Sharp for automatic thumbnail generation (3 sizes)
- **Rate Limiting** configured with 3 tiers (short, medium, long)
- **Global Caching** enabled (30 minutes TTL)
- **Configuration** files (TypeScript, ESLint, Prettier, Jest)

### 📁 Entities Created

**Core:**
- User (with roles, permissions, password hashing)
- Role (with slug auto-generation)
- Permission (resource-based with actions array)
- Image (polymorphic uploads)

**Content:**
- Blog (rich text, slug, status, tags, view counts)
- Experience (work history with dates)
- Expertise (skills with categories)

**Real Estate:**
- Developer
- RealEstateProject (with types and status)
- Property (detailed specs, pricing)
- PropertyPricing (complex payment terms)
- FinancingOption (bank financing)
- Inquiry (lead management)

### 🔐 Authentication Features
- JWT-based authentication
- Password auto-hashing with bcrypt
- User registration and login
- Token refresh
- Permission-based authorization
- Role-based access control
- `@CurrentUser()` decorator for easy user access

### 🖼️ Image Upload Features
- Polymorphic relationship (attach to any entity)
- Automatic thumbnail generation:
  - Small: 300px
  - Medium: 800px
  - Large: 1200px
- Primary image selection
- Image reordering
- Auto-deletion of files when record is deleted

## Quick Start (3 Steps)

### 1. Setup PostgreSQL Database

```bash
# Create database
createdb nestjs_backend

# Or using psql
psql -U postgres -c "CREATE DATABASE nestjs_backend;"
```

### 2. Update .env File

Open `.env` and update these values:

```env
DB_PASSWORD=your_postgres_password
JWT_SECRET=your-super-secret-jwt-key-change-this
```

### 3. Start Development Server

```bash
# The app will auto-create tables in development mode
npm run start:dev
```

Visit: http://localhost:3000/api

## Test the API

### 1. Register a User

```bash
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123",
    "name": "Admin User"
  }'
```

**Response:**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "name": "Admin User"
  }
}
```

### 2. Login

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "password123"
  }'
```

### 3. Get Current User

```bash
curl -X GET http://localhost:3000/api/v1/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### 4. Create a Blog Post

```bash
curl -X POST http://localhost:3000/api/v1/blogs \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Blog Post",
    "content": "<p>This is the content of my blog post.</p>",
    "status": "published",
    "tags": ["nestjs", "typescript"]
  }'
```

### 5. List Blogs

```bash
# Get all published blogs
curl -X GET http://localhost:3000/api/v1/blogs/published

# Search blogs
curl -X GET "http://localhost:3000/api/v1/blogs?search=nestjs&status=published"
```

## Next Steps

### Option 1: Add More Controllers & Services

The entities are ready, but you need to create controllers and services for:
- User management (CRUD operations)
- Role management
- Permission management
- Experience management
- Expertise management
- Real Estate modules (Property, Developer, Project, etc.)

**Example:** Create Property Controller

```bash
# Generate files
nest g module modules/real-estate/property
nest g controller modules/real-estate/property
nest g service modules/real-estate/property

# Follow the Blog module pattern in:
# - src/modules/blog/blog.controller.ts
# - src/modules/blog/blog.service.ts
# - src/modules/blog/dto/
```

### Option 2: Add Database Seeders

Create seeders for initial data:

1. **Create a seeder file:**
```typescript
// src/database/seeders/role-permission.seeder.ts
import { DataSource } from 'typeorm';
import { Role } from '../../modules/role/entities/role.entity';
import { Permission } from '../../modules/permission/entities/permission.entity';

export async function seedRolesAndPermissions(dataSource: DataSource) {
  const roleRepo = dataSource.getRepository(Role);
  const permRepo = dataSource.getRepository(Permission);

  // Create admin role
  const adminRole = roleRepo.create({
    name: 'Administrator',
    slug: 'admin',
  });
  await roleRepo.save(adminRole);

  // Create permissions
  const blogPerm = permRepo.create({
    resource: 'blog',
    actions: ['viewAny', 'view', 'create', 'update', 'delete', 'restore'],
  });
  await permRepo.save(blogPerm);

  // Assign permission to role
  adminRole.permissions = [blogPerm];
  await roleRepo.save(adminRole);
}
```

2. **Run seeder:**
Create a script in `package.json`:
```json
"seed": "ts-node -r tsconfig-paths/register src/database/seeders/run-seeders.ts"
```

### Option 3: Add Swagger API Documentation

```bash
npm install @nestjs/swagger

# Update src/main.ts
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

const config = new DocumentBuilder()
  .setTitle('NestJS Backend API')
  .setDescription('Portfolio & Real Estate Management API')
  .setVersion('1.0')
  .addBearerAuth()
  .build();

const document = SwaggerModule.createDocument(app, config);
SwaggerModule.setup('api/docs', app, document);
```

Visit: http://localhost:3000/api/docs

### Option 4: Production Setup

For production deployment:

1. **Disable synchronize:**
```typescript
// src/config/typeorm.config.ts
synchronize: false, // Always use migrations in production
```

2. **Use migrations:**
```bash
npm run migration:generate -- src/database/migrations/InitialSchema
npm run migration:run
```

3. **Set strong JWT secret:**
```env
JWT_SECRET=$(openssl rand -base64 32)
```

4. **Build and run:**
```bash
npm run build
npm run start:prod
```

## Understanding the Permission System

### How It Works

1. **User ID 1 is Always Admin**
   - The first registered user has full access to everything
   - This is defined in `User.isAdmin()` method

2. **Create Permissions**
   ```typescript
   // Resource = 'blog', Actions = array of allowed operations
   const permission = {
     resource: 'blog',
     actions: ['viewAny', 'view', 'create', 'update', 'delete']
   };
   ```

3. **Create Roles**
   ```typescript
   // Roles have a name and auto-generated slug
   const role = {
     name: 'Editor',
     slug: 'editor' // Auto-generated from name
   };
   ```

4. **Assign Permissions to Roles**
   - Many-to-many relationship via `permission_role` table
   - Can specify which actions from the permission are allowed

5. **Assign Roles to Users**
   - Many-to-many relationship via `user_roles` table
   - Users inherit all permissions from their roles

6. **Protect Routes**
   ```typescript
   @UseGuards(JwtAuthGuard, PermissionGuard)
   @RequirePermission('blog', 'create')
   async createBlog() { ... }
   ```

## Project Structure Explained

```
node-backend/
├── src/
│   ├── main.ts                    # Bootstrap application
│   ├── app.module.ts              # Import all feature modules here
│   ├── config/
│   │   └── typeorm.config.ts      # Database config
│   ├── common/
│   │   ├── guards/                # JwtAuthGuard, PermissionGuard, RolesGuard
│   │   └── decorators/            # @CurrentUser(), @RequirePermission()
│   ├── modules/
│   │   ├── auth/                  # ✅ Complete (login, register, me)
│   │   ├── blog/                  # ✅ Complete (full CRUD example)
│   │   ├── image/                 # ✅ Complete (upload service)
│   │   ├── user/                  # ⚠️ Entity only (needs controller)
│   │   ├── role/                  # ⚠️ Entity only (needs controller)
│   │   ├── permission/            # ⚠️ Entity only (needs controller)
│   │   ├── experience/            # ⚠️ Entity only (needs controller)
│   │   ├── expertise/             # ⚠️ Entity only (needs controller)
│   │   └── real-estate/
│   │       ├── developer/         # ⚠️ Entity only
│   │       ├── project/           # ⚠️ Entity only
│   │       ├── property/          # ⚠️ Entity only
│   │       ├── pricing/           # ⚠️ Entity only
│   │       ├── financing/         # ⚠️ Entity only
│   │       └── inquiry/           # ⚠️ Entity only
│   └── database/
│       └── migrations/            # Auto-generated migration files
├── uploads/                       # Image uploads (auto-created)
├── .env                          # Environment variables
├── .env.example                  # Environment template
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # TypeScript config
├── README.md                     # Project overview
├── docs/
│   ├── CLAUDE.md                # Detailed architecture guide
│   ├── API_ENDPOINTS.md         # Complete API documentation
│   └── GETTING_STARTED.md       # This file!
```

## Common Commands

```bash
# Development
npm run start:dev              # Start with watch mode
npm run start:debug            # Start with debugging

# Production
npm run build                  # Compile TypeScript
npm run start:prod            # Run production build

# Database
npm run migration:generate -- src/database/migrations/MyMigration
npm run migration:run         # Apply migrations
npm run migration:revert      # Rollback last migration

# Code Quality
npm run lint                  # Check code style
npm run format                # Auto-format code
npm run test                  # Run tests
npm run test:cov             # Test with coverage
```

## Troubleshooting

### Port 3000 Already in Use

```bash
# Kill process on port 3000
npx kill-port 3000

# Or change port in .env
PORT=3001
```

### Database Connection Failed

```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Check credentials in .env match your PostgreSQL setup
```

### Build Errors

```bash
# Clean install
rm -rf dist node_modules
npm install
npm run build
```

## Resources

- **[README.md](../README.md)** - Project overview and features
- **[CLAUDE.md](./CLAUDE.md)** - Comprehensive architecture documentation
- **[API_ENDPOINTS.md](./API_ENDPOINTS.md)** - Complete API documentation
- [NestJS Documentation](https://docs.nestjs.com)
- [TypeORM Documentation](https://typeorm.io)

## Need Help?

1. Check **[CLAUDE.md](./CLAUDE.md)** for detailed architecture info
2. Look at **Blog module** as a complete example
3. Use `nest g resource` command for quick scaffolding
4. All entities follow the same patterns

---

**🎉 You're all set!** Start the dev server with `npm run start:dev` and begin building!
