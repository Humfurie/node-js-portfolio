import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expertise, ExpertiseCategory } from './entities/expertise.entity';
import { CreateExpertiseDto } from './dto/create-expertise.dto';
import { UpdateExpertiseDto } from './dto/update-expertise.dto';

@Injectable()
export class ExpertiseService {
  constructor(
    @InjectRepository(Expertise)
    private expertiseRepository: Repository<Expertise>,
  ) {}

  async create(createExpertiseDto: CreateExpertiseDto): Promise<Expertise> {
    const expertise = this.expertiseRepository.create(createExpertiseDto);
    return this.expertiseRepository.save(expertise);
  }

  async findAll(): Promise<Expertise[]> {
    return this.expertiseRepository.find({
      order: {
        categorySlug: 'ASC',
        order: 'ASC',
      },
    });
  }

  async findActive(): Promise<Expertise[]> {
    return this.expertiseRepository.find({
      where: { isActive: true },
      order: {
        categorySlug: 'ASC',
        order: 'ASC',
      },
    });
  }

  async findByCategory(category: ExpertiseCategory): Promise<Expertise[]> {
    return this.expertiseRepository.find({
      where: { categorySlug: category },
      order: { order: 'ASC' },
    });
  }

  async getCategories(): Promise<{ slug: string; name: string }[]> {
    return [
      { slug: ExpertiseCategory.BACKEND, name: 'Backend' },
      { slug: ExpertiseCategory.FRONTEND, name: 'Frontend' },
      { slug: ExpertiseCategory.TOOLS_DEVOPS, name: 'Tools & DevOps' },
    ];
  }

  async findOne(id: number): Promise<Expertise> {
    const expertise = await this.expertiseRepository.findOne({
      where: { id },
    });

    if (!expertise) {
      throw new NotFoundException(`Expertise with ID ${id} not found`);
    }

    return expertise;
  }

  async update(
    id: number,
    updateExpertiseDto: UpdateExpertiseDto,
  ): Promise<Expertise> {
    const expertise = await this.findOne(id);
    Object.assign(expertise, updateExpertiseDto);
    return this.expertiseRepository.save(expertise);
  }

  async remove(id: number): Promise<void> {
    const expertise = await this.findOne(id);
    await this.expertiseRepository.remove(expertise);
  }

  async reorder(expertiseIds: number[]): Promise<void> {
    for (let i = 0; i < expertiseIds.length; i++) {
      await this.expertiseRepository.update(expertiseIds[i], {
        order: i + 1,
      });
    }
  }
}
