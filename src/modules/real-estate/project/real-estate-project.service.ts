import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  RealEstateProject,
  ProjectType,
  ProjectStatus,
} from './entities/real-estate-project.entity';
import { CreateRealEstateProjectDto } from './dto/create-real-estate-project.dto';
import { UpdateRealEstateProjectDto } from './dto/update-real-estate-project.dto';

@Injectable()
export class RealEstateProjectService {
  constructor(
    @InjectRepository(RealEstateProject)
    private projectRepository: Repository<RealEstateProject>,
  ) {}

  async create(
    createProjectDto: CreateRealEstateProjectDto,
  ): Promise<RealEstateProject> {
    const project = this.projectRepository.create(createProjectDto);
    return this.projectRepository.save(project);
  }

  async findAll(filters?: {
    type?: ProjectType;
    status?: ProjectStatus;
    featured?: boolean;
    city?: string;
  }): Promise<RealEstateProject[]> {
    const query = this.projectRepository.createQueryBuilder('project');

    if (filters?.type) {
      query.andWhere('project.project_type = :type', { type: filters.type });
    }

    if (filters?.status) {
      query.andWhere('project.status = :status', { status: filters.status });
    }

    if (filters?.featured !== undefined) {
      query.andWhere('project.featured = :featured', {
        featured: filters.featured,
      });
    }

    if (filters?.city) {
      query.andWhere('project.city ILIKE :city', {
        city: `%${filters.city}%`,
      });
    }

    return query
      .leftJoinAndSelect('project.developer', 'developer')
      .leftJoinAndSelect('project.properties', 'properties')
      .orderBy('project.created_at', 'DESC')
      .getMany();
  }

  async findFeatured(): Promise<RealEstateProject[]> {
    return this.projectRepository.find({
      where: { featured: true },
      relations: ['developer', 'properties'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<RealEstateProject> {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['developer', 'properties', 'images'],
    });

    if (!project) {
      throw new NotFoundException(`Project with ID ${id} not found`);
    }

    return project;
  }

  async findBySlug(slug: string): Promise<RealEstateProject> {
    const project = await this.projectRepository.findOne({
      where: { slug },
      relations: ['developer', 'properties', 'images'],
    });

    if (!project) {
      throw new NotFoundException(`Project with slug ${slug} not found`);
    }

    return project;
  }

  async update(
    id: number,
    updateProjectDto: UpdateRealEstateProjectDto,
  ): Promise<RealEstateProject> {
    const project = await this.findOne(id);
    Object.assign(project, updateProjectDto);
    return this.projectRepository.save(project);
  }

  async remove(id: number): Promise<void> {
    const project = await this.findOne(id);
    await this.projectRepository.remove(project);
  }
}
