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
import { InquiryService } from './inquiry.service';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryDto } from './dto/update-inquiry.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { PermissionGuard } from '@/common/guards/permission.guard';
import { RequirePermission } from '@/common/decorators/permission.decorator';
import { InquiryType, InquiryStatus } from './entities/inquiry.entity';

@Controller('v1/inquiries')
export class InquiryController {
  constructor(private readonly inquiryService: InquiryService) {}

  @Post()
  @Throttle({ short: { limit: 10, ttl: 60000 } })
  create(@Body() createInquiryDto: CreateInquiryDto) {
    return this.inquiryService.create(createInquiryDto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findAll(
    @Query('status') status?: InquiryStatus,
    @Query('type') type?: InquiryType,
    @Query('propertyId') propertyId?: string,
  ) {
    return this.inquiryService.findAll({
      status,
      type,
      propertyId: propertyId ? +propertyId : undefined,
    });
  }

  @Get('new')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findNew() {
    return this.inquiryService.findNew();
  }

  @Get('needs-follow-up')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findNeedsFollowUp() {
    return this.inquiryService.findNeedsFollowUp();
  }

  @Get('statistics')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'viewAny')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  getStatistics() {
    return this.inquiryService.getStatistics();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'view')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  findOne(@Param('id') id: string) {
    return this.inquiryService.findOne(+id);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  update(@Param('id') id: string, @Body() updateInquiryDto: UpdateInquiryDto) {
    return this.inquiryService.update(+id, updateInquiryDto);
  }

  @Patch(':id/mark-in-progress')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  markInProgress(@Param('id') id: string) {
    return this.inquiryService.markInProgress(+id);
  }

  @Patch(':id/mark-responded')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  markResponded(@Param('id') id: string) {
    return this.inquiryService.markResponded(+id);
  }

  @Patch(':id/mark-closed')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  markClosed(@Param('id') id: string) {
    return this.inquiryService.markClosed(+id);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'delete')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  remove(@Param('id') id: string) {
    return this.inquiryService.remove(+id);
  }

  @Post('bulk-update')
  @UseGuards(JwtAuthGuard, PermissionGuard)
  @RequirePermission('inquiry', 'update')
  @Throttle({ medium: { limit: 30, ttl: 60000 } })
  bulkUpdate(@Body() body: { ids: number[]; status: InquiryStatus }) {
    return this.inquiryService.bulkUpdate(body.ids, body.status);
  }
}
