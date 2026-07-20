import { AuditEntity } from '../../common/entity/audit.entity';
import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { CatalogValue } from './catalog-value.entity';

@Entity('CATALOGTYPE')
export class CatalogType extends AuditEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 100 })
  name!: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

}
