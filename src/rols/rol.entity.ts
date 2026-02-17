import { AuditEntity } from 'src/common/entity/audit.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { UserRol } from 'src/users/entity/user-rol.entity';

@Entity('ROL')
export class Rol extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 50 })
  name: string;

  @Column({ nullable: true })
  description?: string;

  @OneToMany(() => UserRol, (userRol) => userRol.rol)
  user_rols?: UserRol[];

}
