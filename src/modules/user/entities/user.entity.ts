import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Exclude } from 'class-transformer';
import { Role } from '../../role/entities/role.entity';
import { Image } from '../../image/entities/image.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  name: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ nullable: true, length: 20 })
  mobile: string;

  @Column({ nullable: true, length: 20 })
  telephone: string;

  @Column()
  @Exclude()
  password: string;

  @Column({ name: 'email_verified_at', type: 'timestamp', nullable: true })
  emailVerifiedAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  // Relationships
  @ManyToMany(() => Role, (role) => role.users, { eager: true })
  @JoinTable({
    name: 'user_roles',
    joinColumn: { name: 'user_id', referencedColumnName: 'id' },
    inverseJoinColumn: { name: 'role_id', referencedColumnName: 'id' },
  })
  roles: Role[];

  @OneToMany(() => Image, (image) => image.imageable, {
    cascade: true,
  })
  images: Image[];

  // Hooks
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password && !this.password.startsWith('$2b$')) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }

  // Methods
  async validatePassword(password: string): Promise<boolean> {
    return bcrypt.compare(password, this.password);
  }

  isAdmin(): boolean {
    return this.id === 1;
  }

  hasRole(roleSlug: string | string[]): boolean {
    if (!this.roles || this.roles.length === 0) return false;

    const slugs = Array.isArray(roleSlug) ? roleSlug : [roleSlug];
    return this.roles.some((role) => slugs.includes(role.slug));
  }

  hasPermission(resource: string, action: string): boolean {
    if (this.isAdmin()) return true;
    if (!this.roles || this.roles.length === 0) return false;

    return this.roles.some((role) => {
      if (!role.permissions || role.permissions.length === 0) return false;

      return role.permissions.some((permission) => {
        if (permission.resource === '*' || permission.resource === resource) {
          const allowedActions =
            permission.pivot?.actions || permission.actions || [];
          return (
            allowedActions.includes('*') || allowedActions.includes(action)
          );
        }
        return false;
      });
    });
  }

  getResourcePermissions(resource: string): string[] {
    if (this.isAdmin()) {
      return ['*'];
    }

    if (!this.roles || this.roles.length === 0) return [];

    const permissions = new Set<string>();

    this.roles.forEach((role) => {
      if (!role.permissions || role.permissions.length === 0) return;

      role.permissions.forEach((permission) => {
        if (permission.resource === '*' || permission.resource === resource) {
          const allowedActions =
            permission.pivot?.actions || permission.actions || [];
          allowedActions.forEach((action) => permissions.add(action));
        }
      });
    });

    return Array.from(permissions);
  }

  getAllPermissions(): Record<string, string[]> {
    if (this.isAdmin()) {
      return { '*': ['*'] };
    }

    if (!this.roles || this.roles.length === 0) return {};

    const permissionsMap: Record<string, Set<string>> = {};

    this.roles.forEach((role) => {
      if (!role.permissions || role.permissions.length === 0) return;

      role.permissions.forEach((permission) => {
        const resource = permission.resource;
        if (!permissionsMap[resource]) {
          permissionsMap[resource] = new Set();
        }

        const allowedActions =
          permission.pivot?.actions || permission.actions || [];
        allowedActions.forEach((action) =>
          permissionsMap[resource].add(action),
        );
      });
    });

    const result: Record<string, string[]> = {};
    Object.keys(permissionsMap).forEach((resource) => {
      result[resource] = Array.from(permissionsMap[resource]);
    });

    return result;
  }
}
