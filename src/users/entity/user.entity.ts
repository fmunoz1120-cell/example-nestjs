import { AuditEntity } from '../../common/entity/audit.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  OneToOne,
  BeforeInsert,
  BeforeUpdate,
} from 'typeorm';
import { Person } from '../../persons/entity/person.entity';
import { UserRol } from './user-rol.entity';
import * as bcrypt from 'bcrypt';

@Entity('USER')
export class User extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 50, unique: true })
  username!: string;

  @Column({ type: 'text', select: false })
  password!: string;

  @OneToOne(() => Person, (person) => person.user)
  person?: Person;

  @OneToMany(() => UserRol, (userRol) => userRol.user)
  user_rols?: UserRol[];

  // Este Hook se ejecuta justo antes de insertar en la DB
  @BeforeInsert()
  @BeforeUpdate()
  async hashPassword() {
    if (this.password) {
      const salt = await bcrypt.genSalt(10); // Genera la semilla
      this.password = await bcrypt.hash(this.password, salt); // Genera el hash
    }
  }
}
