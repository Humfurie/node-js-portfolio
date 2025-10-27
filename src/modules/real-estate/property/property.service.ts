import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Property,
  PropertyType,
  ListingStatus,
} from './entities/property.entity';
import { CreatePropertyDto } from './dto/create-property.dto';
import { UpdatePropertyDto } from './dto/update-property.dto';

@Injectable()
export class PropertyService {
  constructor(
    @InjectRepository(Property)
    private propertyRepository: Repository<Property>,
  ) {}

  async create(createPropertyDto: CreatePropertyDto): Promise<Property> {
    const property = this.propertyRepository.create(createPropertyDto);
    return this.propertyRepository.save(property);
  }

  async findAll(filters?: {
    type?: PropertyType;
    status?: ListingStatus;
    featured?: boolean;
    bedrooms?: number;
    bathrooms?: number;
    minArea?: number;
    maxArea?: number;
    projectId?: number;
  }): Promise<Property[]> {
    const query = this.propertyRepository.createQueryBuilder('property');

    if (filters?.type) {
      query.andWhere('property.property_type = :type', { type: filters.type });
    }

    if (filters?.status) {
      query.andWhere('property.listing_status = :status', {
        status: filters.status,
      });
    }

    if (filters?.featured !== undefined) {
      query.andWhere('property.featured = :featured', {
        featured: filters.featured,
      });
    }

    if (filters?.bedrooms !== undefined) {
      query.andWhere('property.bedrooms = :bedrooms', {
        bedrooms: filters.bedrooms,
      });
    }

    if (filters?.bathrooms !== undefined) {
      query.andWhere('property.bathrooms = :bathrooms', {
        bathrooms: filters.bathrooms,
      });
    }

    if (filters?.minArea !== undefined) {
      query.andWhere('property.floor_area >= :minArea', {
        minArea: filters.minArea,
      });
    }

    if (filters?.maxArea !== undefined) {
      query.andWhere('property.floor_area <= :maxArea', {
        maxArea: filters.maxArea,
      });
    }

    if (filters?.projectId !== undefined) {
      query.andWhere('property.project_id = :projectId', {
        projectId: filters.projectId,
      });
    }

    return query
      .leftJoinAndSelect('property.project', 'project')
      .leftJoinAndSelect('property.pricing', 'pricing')
      .leftJoinAndSelect('property.images', 'images')
      .orderBy('property.created_at', 'DESC')
      .getMany();
  }

  async findAvailable(): Promise<Property[]> {
    return this.propertyRepository.find({
      where: { listingStatus: ListingStatus.AVAILABLE },
      relations: ['project', 'pricing', 'images'],
      order: { createdAt: 'DESC' },
    });
  }

  async findFeatured(): Promise<Property[]> {
    return this.propertyRepository.find({
      where: { featured: true },
      relations: ['project', 'pricing', 'images'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      relations: ['project', 'pricing', 'inquiries', 'images'],
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    return property;
  }

  async findBySlug(slug: string): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { slug },
      relations: ['project', 'pricing', 'inquiries', 'images'],
    });

    if (!property) {
      throw new NotFoundException(`Property with slug ${slug} not found`);
    }

    // Increment view count
    property.incrementViewCount();
    await this.propertyRepository.save(property);

    return property;
  }

  async update(
    id: number,
    updatePropertyDto: UpdatePropertyDto,
  ): Promise<Property> {
    const property = await this.findOne(id);
    Object.assign(property, updatePropertyDto);
    return this.propertyRepository.save(property);
  }

  async remove(id: number): Promise<void> {
    const property = await this.findOne(id);
    await this.propertyRepository.softRemove(property);
  }

  async restore(id: number): Promise<Property> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    return this.propertyRepository.recover(property);
  }

  async forceDelete(id: number): Promise<void> {
    const property = await this.propertyRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!property) {
      throw new NotFoundException(`Property with ID ${id} not found`);
    }

    await this.propertyRepository.remove(property);
  }
}
