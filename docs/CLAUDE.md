# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a NestJS backend application that replicates a Laravel-based portfolio and real estate management system. Built with:
- **NestJS 10** - Progressive Node.js framework
- **TypeORM 0.3** - ORM for database operations
- **PostgreSQL** - Primary database
- **JWT** - Token-based authentication
- **Sharp** - Image processing and thumbnail generation
- **Passport** - Authentication strategies
- **Class Validator** - DTO validation

### Key Features
- Dynamic role-based permission system
- Blog management with rich text support
- Portfolio/experience tracking
- Real estate property management
- Polymorphic image uploads with thumbnails
- Rate limiting and caching
- Soft deletes on most entities

## Development Commands

### Application
- `npm run start` - Start the application
- `npm run start:dev` - Start in development mode with watch (recommended)
- `npm run start:debug` - Start in debug mode
- `npm run start:prod` - Start production build
- `npm run build` - Build the application

### Code Quality
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier
- `npm run test` - Run unit tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:cov` - Run tests with coverage
- `npm run test:e2e` - Run end-to-end tests

### Database Commands

TypeORM migrations:
- `npm run migration:generate -- src/database/migrations/MigrationName` - Generate migration from entity changes
- `npm run migration:create -- src/database/migrations/MigrationName` - Create empty migration
- `npm run migration:run` - Run pending migrations
- `npm run migration:revert` - Revert last migration

## Environment Setup

1. Copy `.env.example` to `.env`
2. Update database credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_USERNAME=postgres
   DB_PASSWORD=your_password
   DB_DATABASE=nestjs_backend
   ```
3. Set JWT secret (use a strong random string in production):
   ```env
   JWT_SECRET=your-secret-key-change-this-in-production
   JWT_EXPIRES_IN=3600
   ```
4. Create the PostgreSQL database
5. Run migrations: `npm run migration:run`

## Architecture

### Project Structure

```
src/
├── main.ts                      # Application entry point, bootstrap
├── app.module.ts                # Root module, imports all feature modules
├── config/
│   └── typeorm.config.ts       # TypeORM configuration & DataSource
├── common/
│   ├── guards/
│   │   ├── jwt-auth.guard.ts   # JWT authentication guard
│   │   ├── permission.guard.ts # Dynamic permission-based authorization
│   │   └── role.guard.ts       # Role-based authorization
│   └── decorators/
│       ├── permission.decorator.ts  # @RequirePermission(resource, action)
│       ├── roles.decorator.ts       # @Roles(...roles)
│       └── current-user.decorator.ts # @CurrentUser() param decorator
├── modules/
│   ├── auth/                   # Authentication (JWT, login, register)
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts
│   │   │   └── local.strategy.ts
│   │   ├── dto/
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   └── auth.module.ts
│   ├── user/                   # User management
│   │   └── entities/user.entity.ts
│   ├── role/                   # Role management
│   │   └── entities/role.entity.ts
│   ├── permission/             # Permission management
│   │   └── entities/permission.entity.ts
│   ├── blog/                   # Blog/content management
│   │   ├── entities/blog.entity.ts
│   │   ├── dto/
│   │   ├── blog.controller.ts
│   │   ├── blog.service.ts
│   │   └── blog.module.ts
│   ├── experience/             # Portfolio experiences
│   │   └── entities/experience.entity.ts
│   ├── expertise/              # Skills/technologies
│   │   └── entities/expertise.entity.ts
│   ├── image/                  # Polymorphic image uploads
│   │   ├── entities/image.entity.ts
│   │   ├── image.service.ts
│   │   └── image.module.ts
│   └── real-estate/            # Real estate management
│       ├── developer/
│       │   └── entities/developer.entity.ts
│       ├── project/
│       │   └── entities/real-estate-project.entity.ts
│       ├── property/
│       │   └── entities/property.entity.ts
│       ├── pricing/
│       │   └── entities/property-pricing.entity.ts
│       ├── financing/
│       │   └── entities/financing-option.entity.ts
│       └── inquiry/
│           └── entities/inquiry.entity.ts
└── database/
    └── migrations/             # TypeORM migrations
```

### Database Entities

**Core Entities:**
- **User** - Authentication, roles, polymorphic images
  - Methods: `isAdmin()`, `hasRole()`, `hasPermission()`, `getAllPermissions()`
  - Password auto-hashing via @BeforeInsert/@BeforeUpdate hooks
  - Soft deletes enabled

- **Role** - Named roles with slug (auto-generated from name)
  - Many-to-many with User and Permission
  - Soft deletes enabled

- **Permission** - Resource-based permissions with actions array
  - Resources: 'blog', 'property', 'developer', 'user', etc.
  - Actions: 'viewAny', 'view', 'create', 'update', 'delete', 'restore'
  - Supports wildcard: '*' for any resource/action

**Content Entities:**
- **Blog** - Rich text content with slug, status, tags, view counts
  - Status enum: draft, published, private
  - Auto-generates slug from title
  - Auto-generates excerpt from content
  - Soft deletes enabled

- **Experience** - Work history with polymorphic images
  - Start/end dates (month + year)
  - Current position flag
  - Display order for custom sorting

- **Expertise** - Skills/technologies with categories
  - Categories: 'be' (Backend), 'fe' (Frontend), 'td' (Tools/DevOps)
  - Active flag and order field

**Image Management:**
- **Image** - Polymorphic uploads attached to any entity
  - Generates 3 thumbnail sizes (small: 300px, medium: 800px, large: 1200px)
  - One primary image per imageable entity
  - Auto-deletes files on entity removal
  - Stores paths in JSON for all sizes

**Real Estate Entities:**
- **Developer** - Property development companies
- **RealEstateProject** - Development projects with amenities
  - Types: condominium, house_and_lot, townhouse, commercial
  - Status: pre-selling, ready_for_occupancy, completed
- **Property** - Individual units with detailed specs
  - Types: studio, 1br, 2br, 3br, penthouse
  - Listing status: available, reserved, sold, not_available
  - Soft deletes enabled
- **PropertyPricing** - Complex pricing with payment terms
- **FinancingOption** - Bank financing details
- **Inquiry** - Lead management with status workflow
  - Types: site_visit, pricing_info, availability, financing, general
  - Status: new, in_progress, responded, closed

### Authentication & Authorization

**JWT Authentication:**
- Endpoint: `POST /api/v1/auth/login`
- Returns access_token (default 3600s expiry)
- Protected routes use `@UseGuards(JwtAuthGuard)`
- User object available via `@CurrentUser()` decorator

**Dynamic Permission System:**
- Users → Roles (many-to-many) → Permissions (many-to-many)
- Permissions define resource + actions
- Check permissions with `@RequirePermission(resource, action)` decorator
- User ID 1 is always admin with all permissions

**Usage Example:**
```typescript
@Post()
@UseGuards(JwtAuthGuard, PermissionGuard)
@RequirePermission('blog', 'create')
async create(@Body() dto: CreateBlogDto, @CurrentUser() user: User) {
  return this.blogService.create(dto);
}
```

### TypeORM Patterns

**Entity Conventions:**
- Use decorators: `@Entity()`, `@Column()`, `@PrimaryGeneratedColumn()`
- Snake_case for database columns: `@Column({ name: 'created_at' })`
- CamelCase for TypeScript properties: `createdAt: Date`
- Timestamps: `@CreateDateColumn()`, `@UpdateDateColumn()`
- Soft deletes: `@DeleteDateColumn()` (adds deleted_at column)

**Relationships:**
- `@ManyToOne()` - Many entities to one (FK on this entity)
- `@OneToMany()` - One entity to many (FK on other entity)
- `@ManyToMany()` - Many to many (requires join table with `@JoinTable()`)
- `@OneToOne()` - One to one (requires `@JoinColumn()` on owner side)

**Hooks:**
- `@BeforeInsert()`, `@BeforeUpdate()` - Transform data before save
- `@BeforeRemove()` - Cleanup before deletion
- Example: Password hashing, slug generation

**Repositories:**
```typescript
@InjectRepository(Blog)
private blogRepository: Repository<Blog>
```

### Image Upload Service

The ImageService handles file uploads with automatic thumbnail generation:

```typescript
// Upload image
await this.imageService.uploadImage(
  file,              // Express.Multer.File
  'Property',        // imageableType
  propertyId         // imageableId
);

// Set primary image
await this.imageService.setPrimaryImage(imageId, 'Property', propertyId);

// Reorder images
await this.imageService.reorderImages('Property', propertyId, [3, 1, 2]);

// Get all images
const images = await this.imageService.getImagesByImageable('Property', propertyId);
```

Images are stored in `uploads/{imageableType}/` directory with thumbnails.

### Rate Limiting

Three throttle tiers configured globally:
- **short**: 10 requests per second (login, register)
- **medium**: 30 requests per minute (authenticated writes)
- **long**: 60 requests per minute (public reads)

Override per endpoint:
```typescript
@Throttle({ short: { limit: 5, ttl: 60000 } })
```

### Caching

Global cache enabled (30 minutes TTL). Use for expensive queries:

```typescript
@Inject(CACHE_MANAGER)
private cacheManager: Cache

const cached = await this.cacheManager.get('key');
if (!cached) {
  const data = await this.expensiveQuery();
  await this.cacheManager.set('key', data, 1800000);
  return data;
}
```

## API Endpoints

### Authentication (v1/auth)
- `POST /api/v1/auth/register` - Register new user
- `POST /api/v1/auth/login` - Login (returns JWT)
- `GET /api/v1/auth/me` - Get current user with permissions (requires JWT)
- `POST /api/v1/auth/refresh` - Refresh token (requires JWT)
- `POST /api/v1/auth/logout` - Logout (requires JWT)

### Blogs (v1/blogs)
- `GET /api/v1/blogs` - List all blogs (with ?status and ?search filters)
- `GET /api/v1/blogs/published` - List published blogs only
- `GET /api/v1/blogs/:id` - Get blog by ID
- `GET /api/v1/blogs/slug/:slug` - Get blog by slug (increments view count)
- `POST /api/v1/blogs` - Create blog (requires 'blog' 'create' permission)
- `PATCH /api/v1/blogs/:id` - Update blog (requires 'blog' 'update' permission)
- `DELETE /api/v1/blogs/:id` - Soft delete blog (requires 'blog' 'delete' permission)
- `PATCH /api/v1/blogs/:id/restore` - Restore deleted blog (requires 'blog' 'restore' permission)

## Development Guidelines

### Creating New Modules

1. Generate module structure:
   ```bash
   nest g module modules/feature
   nest g controller modules/feature
   nest g service modules/feature
   ```

2. Create entity in `modules/feature/entities/feature.entity.ts`

3. Create DTOs in `modules/feature/dto/`

4. Import TypeOrmModule in feature module:
   ```typescript
   @Module({
     imports: [TypeOrmModule.forFeature([Feature])],
     controllers: [FeatureController],
     providers: [FeatureService],
     exports: [FeatureService],
   })
   ```

5. Add module to `app.module.ts` imports

### Adding Permissions

1. Apply guards to controller/route:
   ```typescript
   @UseGuards(JwtAuthGuard, PermissionGuard)
   @RequirePermission('resource-name', 'action-name')
   ```

2. Create permission records in database with resource and actions array

3. Assign permissions to roles via permission_role pivot table

### Working with Soft Deletes

Entities with `@DeleteDateColumn()` support soft deletes:

```typescript
// Soft delete
await repository.softRemove(entity);

// Restore
await repository.recover(entity);

// Force delete
await repository.remove(entity);

// Find with deleted
await repository.find({ withDeleted: true });
```

### File Uploads

Use multer for file handling. ImageService expects `Express.Multer.File`:

```typescript
@Post('upload')
@UseInterceptors(FileInterceptor('file'))
async upload(@UploadedFile() file: Express.Multer.File) {
  return this.imageService.uploadImage(file, 'Blog', blogId);
}
```

## Common Tasks

### Run Development Server
```bash
npm run start:dev
```
Access at http://localhost:3000/api

### Create Migration After Entity Changes
```bash
npm run migration:generate -- src/database/migrations/AddNewField
npm run migration:run
```

### Test Authentication
```bash
# Register
curl -X POST http://localhost:3000/api/v1/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User"}'

# Login
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Add New Entity with Soft Deletes
```typescript
@Entity('my_table')
export class MyEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;
}
```

## Notes

- All API routes are prefixed with `/api` (configured in main.ts)
- Versioning uses URL path: `/api/v1/...`
- Global validation pipe strips unknown properties (whitelist: true)
- TypeORM synchronize is enabled in development only
- Production should always use migrations
- JWT secret must be changed in production
- File uploads stored in `./uploads/` directory (create if needed)
- Rate limiting is applied globally via APP_GUARD
