import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Experience } from './entities/experience.entity';
import { CreateExperienceDto } from './dto/create-experience.dto';
import { UpdateExperienceDto } from './dto/update-experience.dto';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private experienceRepository: Repository<Experience>,
  ) {}

  async create(createExperienceDto: CreateExperienceDto): Promise<Experience> {
    const experience = this.experienceRepository.create(createExperienceDto);
    return this.experienceRepository.save(experience);
  }

  async findAll(): Promise<Experience[]> {
    return this.experienceRepository.find({
      relations: ['user', 'images'],
      order: {
        displayOrder: 'ASC',
        startYear: 'DESC',
        startMonth: 'DESC',
      },
    });
  }

  async findByUser(userId: number): Promise<Experience[]> {
    return this.experienceRepository.find({
      where: { userId },
      relations: ['images'],
      order: {
        displayOrder: 'ASC',
        startYear: 'DESC',
        startMonth: 'DESC',
      },
    });
  }

  async findCurrent(): Promise<Experience[]> {
    return this.experienceRepository.find({
      where: { isCurrentPosition: true },
      relations: ['user', 'images'],
      order: { displayOrder: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { id },
      relations: ['user', 'images'],
    });

    if (!experience) {
      throw new NotFoundException(`Experience with ID ${id} not found`);
    }

    return experience;
  }

  async update(
    id: number,
    updateExperienceDto: UpdateExperienceDto,
  ): Promise<Experience> {
    const experience = await this.findOne(id);
    Object.assign(experience, updateExperienceDto);
    return this.experienceRepository.save(experience);
  }

  async remove(id: number): Promise<void> {
    const experience = await this.findOne(id);
    await this.experienceRepository.softRemove(experience);
  }

  async restore(id: number): Promise<Experience> {
    const experience = await this.experienceRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!experience) {
      throw new NotFoundException(`Experience with ID ${id} not found`);
    }

    return this.experienceRepository.recover(experience);
  }

  async reorder(experienceIds: number[]): Promise<void> {
    for (let i = 0; i < experienceIds.length; i++) {
      await this.experienceRepository.update(experienceIds[i], {
        displayOrder: i + 1,
      });
    }
  }
}
