import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Developer } from './entities/developer.entity';
import { CreateDeveloperDto } from './dto/create-developer.dto';
import { UpdateDeveloperDto } from './dto/update-developer.dto';

@Injectable()
export class DeveloperService {
  constructor(
    @InjectRepository(Developer)
    private developerRepository: Repository<Developer>,
  ) {}

  async create(createDeveloperDto: CreateDeveloperDto): Promise<Developer> {
    const developer = this.developerRepository.create(createDeveloperDto);
    return this.developerRepository.save(developer);
  }

  async findAll(): Promise<Developer[]> {
    return this.developerRepository.find({
      relations: ['projects'],
      order: { companyName: 'ASC' },
    });
  }

  async findActive(): Promise<Developer[]> {
    return this.developerRepository.find({
      where: { isActive: true },
      relations: ['projects'],
      order: { companyName: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Developer> {
    const developer = await this.developerRepository.findOne({
      where: { id },
      relations: ['projects', 'images'],
    });

    if (!developer) {
      throw new NotFoundException(`Developer with ID ${id} not found`);
    }

    return developer;
  }

  async update(
    id: number,
    updateDeveloperDto: UpdateDeveloperDto,
  ): Promise<Developer> {
    const developer = await this.findOne(id);
    Object.assign(developer, updateDeveloperDto);
    return this.developerRepository.save(developer);
  }

  async remove(id: number): Promise<void> {
    const developer = await this.findOne(id);
    await this.developerRepository.remove(developer);
  }
}
