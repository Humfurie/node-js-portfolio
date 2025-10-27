import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Permission } from './entities/permission.entity';
import { CreatePermissionDto } from './dto/create-permission.dto';
import { UpdatePermissionDto } from './dto/update-permission.dto';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {}

  async create(createPermissionDto: CreatePermissionDto): Promise<Permission> {
    // Check if resource exists
    const existing = await this.permissionRepository.findOne({
      where: { resource: createPermissionDto.resource },
    });

    if (existing) {
      throw new ConflictException('Permission resource already exists');
    }

    const permission = this.permissionRepository.create(createPermissionDto);
    return this.permissionRepository.save(permission);
  }

  async findAll(): Promise<Permission[]> {
    return this.permissionRepository.find({
      relations: ['roles'],
      order: { resource: 'ASC' },
    });
  }

  async findOne(id: number): Promise<Permission> {
    const permission = await this.permissionRepository.findOne({
      where: { id },
      relations: ['roles'],
    });

    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }

    return permission;
  }

  async findByResource(resource: string): Promise<Permission> {
    const permission = await this.permissionRepository.findOne({
      where: { resource },
      relations: ['roles'],
    });

    if (!permission) {
      throw new NotFoundException(
        `Permission with resource ${resource} not found`,
      );
    }

    return permission;
  }

  async update(
    id: number,
    updatePermissionDto: UpdatePermissionDto,
  ): Promise<Permission> {
    const permission = await this.findOne(id);

    // Check if new resource name conflicts
    if (
      updatePermissionDto.resource &&
      updatePermissionDto.resource !== permission.resource
    ) {
      const existing = await this.permissionRepository.findOne({
        where: { resource: updatePermissionDto.resource },
      });

      if (existing) {
        throw new ConflictException('Permission resource already exists');
      }
    }

    Object.assign(permission, updatePermissionDto);
    return this.permissionRepository.save(permission);
  }

  async remove(id: number): Promise<void> {
    const permission = await this.findOne(id);
    await this.permissionRepository.softRemove(permission);
  }

  async restore(id: number): Promise<Permission> {
    const permission = await this.permissionRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }

    return this.permissionRepository.recover(permission);
  }

  async forceDelete(id: number): Promise<void> {
    const permission = await this.permissionRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }

    await this.permissionRepository.remove(permission);
  }
}
