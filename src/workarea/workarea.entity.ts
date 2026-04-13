import { AuditEntity } from '../common/entity/audit.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { Person } from '../persons/entity/person.entity';

@Entity('WORKAREA')
export class WorkArea extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'smallint' })
  code!: number;

  @Column({ length: 100 })
  name!: string;
  
  @Column({ type: 'text', nullable: true })
  description?: string;

  @OneToMany(() => Person, (person) => person.workArea)
  persons?: Person[];

}
