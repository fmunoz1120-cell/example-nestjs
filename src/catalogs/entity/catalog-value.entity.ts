import { AuditEntity } from '../../common/entity/audit.entity';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { CatalogType } from './catalog-type.entity';

@Entity('CATALOGVALUE')
export class CatalogValue extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 5 })
  code!: string;

  @Column({ length: 75 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({ type: 'uuid' })
  catalogtype_id!: string;
}
