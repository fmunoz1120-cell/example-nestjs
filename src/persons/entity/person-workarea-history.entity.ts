import { AuditEntity } from '../../common/entity/audit.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Person } from './person.entity';
import { WorkArea } from '../../workarea/workarea.entity';

@Entity('PERSON_WORKAREA_HISTORY')
export class PersonWorkareaHistory extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  person_id!: string;

  @Column({ type: 'uuid' })
  workarea_id!: string;

  @Column({ type: 'timestamptz' })
  start_date!: Date;

  @Column({ type: 'timestamptz', nullable: true })
  end_date?: Date;

  @ManyToOne(() => Person)
  @JoinColumn({ name: 'person_id' })
  person!: Person;

  @ManyToOne(() => WorkArea)
  @JoinColumn({ name: 'workarea_id' })
  workArea!: WorkArea;
}
