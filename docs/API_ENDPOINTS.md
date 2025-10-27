# API Endpoints

Complete list of all available API endpoints in the NestJS backend.

## Authentication Endpoints

### POST /api/v1/auth/register
Register a new user.
- **Body**: `{ email, password, name, mobile?, telephone? }`
- **Rate Limit**: 5 req/min
- **Returns**: `{ access_token, user }`

### POST /api/v1/auth/login
Login with email and password.
- **Body**: `{ email, password }`
- **Rate Limit**: 10 req/min
- **Returns**: `{ access_token, user: { id, email, name, permissions } }`

### GET /api/v1/auth/me
Get current authenticated user.
- **Auth**: Required (JWT)
- **Rate Limit**: Default
- **Returns**: User with roles and permissions

### POST /api/v1/auth/refresh
Refresh JWT token.
- **Auth**: Required (JWT)
- **Rate Limit**: Default
- **Returns**: `{ access_token }`

### POST /api/v1/auth/logout
Logout (client-side token removal).
- **Auth**: Required (JWT)
- **Rate Limit**: Default
- **Returns**: `{ message }`

---

## User Management

### GET /api/v1/users
List all users.
- **Auth**: Required (user:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: Array of users with roles

### GET /api/v1/users/:id
Get user by ID.
- **Auth**: Required (user:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: User with roles and permissions

### POST /api/v1/users
Create a new user.
- **Auth**: Required (user:create permission)
- **Body**: `{ name, email, password, mobile?, telephone?, roleIds? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created user

### PATCH /api/v1/users/:id
Update user.
- **Auth**: Required (user:update permission)
- **Body**: Partial user data
- **Rate Limit**: 30 req/min
- **Returns**: Updated user

### DELETE /api/v1/users/:id
Soft delete user.
- **Auth**: Required (user:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/users/:id/restore
Restore soft-deleted user.
- **Auth**: Required (user:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored user

### DELETE /api/v1/users/:id/force
Force delete user (permanent).
- **Auth**: Required (user:forceDelete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/users/:id/assign-role
Assign role to user.
- **Auth**: Required (user:update permission)
- **Body**: `{ roleId }`
- **Rate Limit**: 30 req/min
- **Returns**: Updated user

### DELETE /api/v1/users/:id/roles/:roleId
Remove role from user.
- **Auth**: Required (user:update permission)
- **Rate Limit**: 30 req/min
- **Returns**: Updated user

---

## Role Management

### GET /api/v1/roles
List all roles.
- **Auth**: Required (role:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: Array of roles with permissions

### GET /api/v1/roles/:id
Get role by ID.
- **Auth**: Required (role:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: Role with permissions and users

### GET /api/v1/roles/slug/:slug
Get role by slug.
- **Auth**: Required (role:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: Role with permissions

### POST /api/v1/roles
Create a new role.
- **Auth**: Required (role:create permission)
- **Body**: `{ name, slug?, permissionIds? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created role

### PATCH /api/v1/roles/:id
Update role.
- **Auth**: Required (role:update permission)
- **Body**: Partial role data
- **Rate Limit**: 30 req/min
- **Returns**: Updated role

### DELETE /api/v1/roles/:id
Soft delete role.
- **Auth**: Required (role:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/roles/:id/restore
Restore soft-deleted role.
- **Auth**: Required (role:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored role

### DELETE /api/v1/roles/:id/force
Force delete role (permanent).
- **Auth**: Required (role:forceDelete permission)
- **Rate Limit**: 30 req/min

---

## Permission Management

### GET /api/v1/permissions
List all permissions.
- **Auth**: Required (permission:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: Array of permissions with roles

### GET /api/v1/permissions/:id
Get permission by ID.
- **Auth**: Required (permission:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: Permission with roles

### GET /api/v1/permissions/resource/:resource
Get permission by resource name.
- **Auth**: Required (permission:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: Permission with roles

### POST /api/v1/permissions
Create a new permission.
- **Auth**: Required (permission:create permission)
- **Body**: `{ resource, actions: string[] }`
- **Rate Limit**: 30 req/min
- **Returns**: Created permission

### PATCH /api/v1/permissions/:id
Update permission.
- **Auth**: Required (permission:update permission)
- **Body**: Partial permission data
- **Rate Limit**: 30 req/min
- **Returns**: Updated permission

### DELETE /api/v1/permissions/:id
Soft delete permission.
- **Auth**: Required (permission:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/permissions/:id/restore
Restore soft-deleted permission.
- **Auth**: Required (permission:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored permission

### DELETE /api/v1/permissions/:id/force
Force delete permission (permanent).
- **Auth**: Required (permission:forceDelete permission)
- **Rate Limit**: 30 req/min

---

## Blog Management

### GET /api/v1/blogs
List all blogs.
- **Rate Limit**: 60 req/min
- **Query**: `?status=published&search=keyword`
- **Returns**: Array of blogs

### GET /api/v1/blogs/published
List published blogs only.
- **Rate Limit**: 60 req/min
- **Returns**: Array of published blogs

### GET /api/v1/blogs/:id
Get blog by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Blog post

### GET /api/v1/blogs/slug/:slug
Get blog by slug (increments view count).
- **Rate Limit**: 60 req/min
- **Returns**: Blog post

### POST /api/v1/blogs
Create a new blog post.
- **Auth**: Required (blog:create permission)
- **Body**: `{ title, content, status?, excerpt?, tags?, featuredImage?, metaData? }`
- **Rate Limit**: 10 req/min
- **Returns**: Created blog

### PATCH /api/v1/blogs/:id
Update blog post.
- **Auth**: Required (blog:update permission)
- **Body**: Partial blog data
- **Rate Limit**: 30 req/min
- **Returns**: Updated blog

### DELETE /api/v1/blogs/:id
Soft delete blog post.
- **Auth**: Required (blog:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/blogs/:id/restore
Restore deleted blog post.
- **Auth**: Required (blog:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored blog

---

## Experience Management

### GET /api/v1/experiences
List all experiences.
- **Rate Limit**: 60 req/min
- **Query**: `?userId=1`
- **Returns**: Array of experiences

### GET /api/v1/experiences/current
List current positions.
- **Rate Limit**: 60 req/min
- **Returns**: Array of current experiences

### GET /api/v1/experiences/:id
Get experience by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Experience with user and images

### POST /api/v1/experiences
Create a new experience.
- **Auth**: Required (experience:create permission)
- **Body**: `{ userId, position, company, location?, description?, startMonth, startYear, endMonth?, endYear?, isCurrentPosition?, displayOrder? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created experience

### PATCH /api/v1/experiences/:id
Update experience.
- **Auth**: Required (experience:update permission)
- **Body**: Partial experience data
- **Rate Limit**: 30 req/min
- **Returns**: Updated experience

### DELETE /api/v1/experiences/:id
Soft delete experience.
- **Auth**: Required (experience:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/experiences/:id/restore
Restore deleted experience.
- **Auth**: Required (experience:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored experience

### POST /api/v1/experiences/reorder
Reorder experiences.
- **Auth**: Required (experience:update permission)
- **Body**: `{ experienceIds: number[] }`
- **Rate Limit**: 30 req/min

---

## Expertise Management

### GET /api/v1/expertises
List active expertises.
- **Rate Limit**: 60 req/min
- **Query**: `?category=be` (be, fe, td)
- **Returns**: Array of active expertises

### GET /api/v1/expertises/categories
Get expertise categories.
- **Rate Limit**: 60 req/min
- **Returns**: `[{ slug, name }]`

### GET /api/v1/expertises/:id
Get expertise by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Expertise

### POST /api/v1/expertises
Create a new expertise.
- **Auth**: Required (expertise:create permission)
- **Body**: `{ name, categorySlug, image?, order?, isActive? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created expertise

### PATCH /api/v1/expertises/:id
Update expertise.
- **Auth**: Required (expertise:update permission)
- **Body**: Partial expertise data
- **Rate Limit**: 30 req/min
- **Returns**: Updated expertise

### DELETE /api/v1/expertises/:id
Delete expertise.
- **Auth**: Required (expertise:delete permission)
- **Rate Limit**: 30 req/min

### POST /api/v1/expertises/reorder
Reorder expertises.
- **Auth**: Required (expertise:update permission)
- **Body**: `{ expertiseIds: number[] }`
- **Rate Limit**: 30 req/min

---

## Developer Management

### GET /api/v1/developers
List active developers.
- **Rate Limit**: 60 req/min
- **Returns**: Array of active developers with projects

### GET /api/v1/developers/:id
Get developer by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Developer with projects and images

### POST /api/v1/developers
Create a new developer.
- **Auth**: Required (developer:create permission)
- **Body**: `{ companyName, description?, address?, city?, province?, contactPerson?, contactEmail?, contactPhone?, website?, licenseNumber?, establishedYear?, logoUrl?, isActive? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created developer

### PATCH /api/v1/developers/:id
Update developer.
- **Auth**: Required (developer:update permission)
- **Body**: Partial developer data
- **Rate Limit**: 30 req/min
- **Returns**: Updated developer

### DELETE /api/v1/developers/:id
Delete developer.
- **Auth**: Required (developer:delete permission)
- **Rate Limit**: 30 req/min

---

## Real Estate Project Management

### GET /api/v1/projects
List projects.
- **Rate Limit**: 60 req/min
- **Query**: `?type=condominium&status=pre-selling&featured=true&city=Manila`
- **Returns**: Array of projects with developer and properties

### GET /api/v1/projects/featured
List featured projects.
- **Rate Limit**: 60 req/min
- **Returns**: Array of featured projects

### GET /api/v1/projects/:id
Get project by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Project with developer, properties, and images

### GET /api/v1/projects/slug/:slug
Get project by slug.
- **Rate Limit**: 60 req/min
- **Returns**: Project with developer, properties, and images

### POST /api/v1/projects
Create a new project.
- **Auth**: Required (project:create permission)
- **Body**: `{ developerId, name, projectType, description?, address?, city?, province?, amenities?, virtualTourUrl?, featured? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created project

### PATCH /api/v1/projects/:id
Update project.
- **Auth**: Required (project:update permission)
- **Body**: Partial project data
- **Rate Limit**: 30 req/min
- **Returns**: Updated project

### DELETE /api/v1/projects/:id
Delete project.
- **Auth**: Required (project:delete permission)
- **Rate Limit**: 30 req/min

---

## Property Management

### GET /api/v1/properties
List properties.
- **Rate Limit**: 60 req/min
- **Query**: `?type=2br&status=available&featured=true&bedrooms=2&bathrooms=1&minArea=50&maxArea=100&projectId=1`
- **Returns**: Array of properties with project, pricing, and images

### GET /api/v1/properties/available
List available properties.
- **Rate Limit**: 60 req/min
- **Returns**: Array of available properties

### GET /api/v1/properties/featured
List featured properties.
- **Rate Limit**: 60 req/min
- **Returns**: Array of featured properties

### GET /api/v1/properties/:id
Get property by ID.
- **Rate Limit**: 60 req/min
- **Returns**: Property with project, pricing, inquiries, and images

### GET /api/v1/properties/slug/:slug
Get property by slug (increments view count).
- **Rate Limit**: 60 req/min
- **Returns**: Property with all relations

### POST /api/v1/properties
Create a new property.
- **Auth**: Required (property:create permission)
- **Body**: `{ title, propertyType, floorArea, projectId?, description?, unitNumber?, bedrooms?, bathrooms?, features?, listingStatus? }`
- **Rate Limit**: 30 req/min
- **Returns**: Created property

### PATCH /api/v1/properties/:id
Update property.
- **Auth**: Required (property:update permission)
- **Body**: Partial property data
- **Rate Limit**: 30 req/min
- **Returns**: Updated property

### DELETE /api/v1/properties/:id
Soft delete property.
- **Auth**: Required (property:delete permission)
- **Rate Limit**: 30 req/min

### PATCH /api/v1/properties/:id/restore
Restore soft-deleted property.
- **Auth**: Required (property:restore permission)
- **Rate Limit**: 30 req/min
- **Returns**: Restored property

### DELETE /api/v1/properties/:id/force
Force delete property (permanent).
- **Auth**: Required (property:forceDelete permission)
- **Rate Limit**: 30 req/min

---

## Inquiry Management

### POST /api/v1/inquiries
Create a new inquiry (public endpoint).
- **Rate Limit**: 10 req/min
- **Body**: `{ propertyId, customerName, customerEmail, customerPhone?, inquiryType?, message, preferredContactTime? }`
- **Returns**: Created inquiry

### GET /api/v1/inquiries
List all inquiries.
- **Auth**: Required (inquiry:viewAny permission)
- **Rate Limit**: 30 req/min
- **Query**: `?status=new&type=site_visit&propertyId=1`
- **Returns**: Array of inquiries with property

### GET /api/v1/inquiries/new
List new inquiries.
- **Auth**: Required (inquiry:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: Array of new inquiries

### GET /api/v1/inquiries/needs-follow-up
List inquiries that need follow-up.
- **Auth**: Required (inquiry:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: Array of inquiries (new or in_progress)

### GET /api/v1/inquiries/statistics
Get inquiry statistics.
- **Auth**: Required (inquiry:viewAny permission)
- **Rate Limit**: 30 req/min
- **Returns**: `{ total, new, inProgress, responded, closed }`

### GET /api/v1/inquiries/:id
Get inquiry by ID.
- **Auth**: Required (inquiry:view permission)
- **Rate Limit**: 30 req/min
- **Returns**: Inquiry with property

### PATCH /api/v1/inquiries/:id
Update inquiry.
- **Auth**: Required (inquiry:update permission)
- **Body**: Partial inquiry data
- **Rate Limit**: 30 req/min
- **Returns**: Updated inquiry

### PATCH /api/v1/inquiries/:id/mark-in-progress
Mark inquiry as in progress.
- **Auth**: Required (inquiry:update permission)
- **Rate Limit**: 30 req/min
- **Returns**: Updated inquiry

### PATCH /api/v1/inquiries/:id/mark-responded
Mark inquiry as responded.
- **Auth**: Required (inquiry:update permission)
- **Rate Limit**: 30 req/min
- **Returns**: Updated inquiry (sets followedUpAt timestamp)

### PATCH /api/v1/inquiries/:id/mark-closed
Mark inquiry as closed.
- **Auth**: Required (inquiry:update permission)
- **Rate Limit**: 30 req/min
- **Returns**: Updated inquiry

### DELETE /api/v1/inquiries/:id
Delete inquiry.
- **Auth**: Required (inquiry:delete permission)
- **Rate Limit**: 30 req/min

### POST /api/v1/inquiries/bulk-update
Bulk update inquiry status.
- **Auth**: Required (inquiry:update permission)
- **Body**: `{ ids: number[], status: InquiryStatus }`
- **Rate Limit**: 30 req/min

---

## Rate Limits

- **short**: 10 requests per second (authentication endpoints)
- **medium**: 30 requests per minute (authenticated write operations)
- **long**: 60 requests per minute (public read operations)

## Permission Resources

All endpoints require specific permissions based on the resource and action:

- **Resources**: user, role, permission, blog, experience, expertise, developer, project, property, inquiry
- **Actions**: viewAny, view, create, update, delete, restore, forceDelete

User ID 1 is always admin with all permissions.

## Response Codes

- **200** - Success
- **201** - Created
- **400** - Bad Request (validation error)
- **401** - Unauthorized (missing/invalid token)
- **403** - Forbidden (insufficient permissions)
- **404** - Not Found
- **429** - Too Many Requests (rate limit exceeded)
- **500** - Internal Server Error
