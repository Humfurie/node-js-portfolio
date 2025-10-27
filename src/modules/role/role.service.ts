import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Role } from './entities/role.entity';
import { Permission } from '../permission/entities/permission.entity';
import { CreateRoleDto } from './dto/create-role.dto';
import { UpdateRoleDto } from './dto/update-role.dto';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role)
    private roleRepository: Repository<Role>,
    @InjectRepository(Permission)
    private permissionRepository: Repository<Permission>,
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const { permissionIds, ...roleData } = createRoleDto;

    // Check if slug exists
    if (roleData.slug) {
      const existing = await this.roleRepository.findOne({
        where: { slug: roleData.slug },
      });
      if (existing) {
        throw new ConflictException('Role slug already exists');
      }
    }

    const role = this.roleRepository.create(roleData);

    // Assign permissions if provided
    if (permissionIds && permissionIds.length > 0) {
      role.permissions = await this.permissionRepository.findByIds(
        permissionIds,
      );
    }

    return this.roleRepository.save(role);
  }

  async findAll(): Promise<Role[]> {
    return this.roleRepository.find({
      relations: ['permissions'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { id },
      relations: ['permissions', 'users'],
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return role;
  }

  async findBySlug(slug: string): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { slug },
      relations: ['permissions'],
    });

    if (!role) {
      throw new NotFoundException(`Role with slug ${slug} not found`);
    }

    return role;
  }

  async update(id: number, updateRoleDto: UpdateRoleDto): Promise<Role> {
    const role = await this.findOne(id);
    const { permissionIds, ...updateData } = updateRoleDto;

    Object.assign(role, updateData);

    // Update permissions if provided
    if (permissionIds !== undefined) {
      if (permissionIds.length > 0) {
        role.permissions = await this.permissionRepository.findByIds(
          permissionIds,
        );
      } else {
        role.permissions = [];
      }
    }

    return this.roleRepository.save(role);
  }

  async remove(id: number): Promise<void> {
    const role = await this.findOne(id);
    await this.roleRepository.softRemove(role);
  }

  async restore(id: number): Promise<Role> {
    const role = await this.roleRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    return this.roleRepository.recover(role);
  }

  async forceDelete(id: number): Promise<void> {
    const role = await this.roleRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!role) {
      throw new NotFoundException(`Role with ID ${id} not found`);
    }

    await this.roleRepository.remove(role);
  }
}
