import { Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

export class AuditEntity {
  @Column({ type: 'smallint', default: 1 })
  status!: number;

  @CreateDateColumn({ type: 'timestamptz', name: 'creation_date' })
  creation_date!: Date;

  @Column({ type: 'uuid' })
  creation_user!: string;

  @UpdateDateColumn({
    type: 'timestamptz',
    name: 'modification_date',
    nullable: true,
  })
  modification_date?: Date;

  @Column({ type: 'uuid', nullable: true })
  modification_user?: string;
}
