import { AuditEntity } from '../../common/entity/audit.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { User } from '../../users/entity/user.entity';
import { PersonWorkareaHistory } from './person-workarea-history.entity';
import { WorkArea } from '../..//workarea/workarea.entity';
import { CatalogValue } from '../../catalogs/entity/catalog-value.entity';

@Entity('PERSON')
export class Person extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 20, unique: true })
  document!: string;

  @Column({ length: 100 })
  first_name!: string;

  @Column({ length: 100 })
  last_name!: string;

  @Column({ length: 150, unique: true })
  email!: string;

  @Column({ type: 'uuid', nullable: true })
  user_id?: string;

  @Column({ type: 'uuid', nullable: true })
  gender_id?: string;

  @Column({ nullable: true })
  birth_date?: Date;

  @OneToOne(() => User, (user) => user.person, { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @OneToMany(() => PersonWorkareaHistory, (history) => history.person)
  workareasHistory?: PersonWorkareaHistory[];

  @ManyToOne(() => WorkArea, (workarea) => workarea.persons, { nullable: true })
  @JoinColumn({ name: 'workarea_id' })
  workArea?: WorkArea;

  @ManyToOne(() => CatalogValue, { nullable: true })
  @JoinColumn({ name: 'gender_id' })
  gender?: CatalogValue;
}
