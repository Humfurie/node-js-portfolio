import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import { BlogService } from './blog.service';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';
import { BlogStatus } from './entities/blog.entity';

@Controller('v1/blogs')
export class BlogController {
  constructor(private readonly blogService: BlogService) {}

  @Post()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('blog', 'create')
  @Throttle({ medium: { limit: 10, ttl: 60000 } })
  create(@Body() createBlogDto: CreateBlogDto) {
    return this.blogService.create(createBlogDto);
  }

  @Get()
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findAll(@Query('status') status?: BlogStatus, @Query('search') search?: string) {
    return this.blogService.findAll({ status, search });
  }

  @Get('published')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findPublished() {
    return this.blogService.findPublished();
  }

  @Get(':id')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.blogService.findOne(+id);
  }

  @Get('slug/:slug')
  @Throttle({ long: { limit: 60, ttl: 60000 } })
  findBySlug(@Param('slug') slug: string) {
    return this.blogService.findBySlug(slug);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('blog', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(@Param('id') id: string, @Body() updateBlogDto: UpdateBlogDto) {
    return this.blogService.update(+id, updateBlogDto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('blog', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.blogService.remove(+id);
  }

  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('blog', 'restore')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  restore(@Param('id') id: string) {
    return this.blogService.restore(+id);
  }
}
