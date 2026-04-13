import { AuditEntity } from '../../common/entity/audit.entity';
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { User } from './user.entity';
import { Rol } from '../../rols/rol.entity';

@Entity('USER_ROL')
export class UserRol extends AuditEntity {
  @PrimaryColumn({ type: 'uuid' })
  user_id!: string;

  @PrimaryColumn({ type: 'uuid' })
  rol_id!: string;

  @ManyToOne(() => User, (user) => user.user_rols)
  @JoinColumn({ name: 'user_id' })
  user!: User;

  @ManyToOne(() => Rol, (rol) => rol.user_rols)
  @JoinColumn({ name: 'rol_id' })
  rol!: Rol;

}
