/* eslint-disable prettier/prettier */
import { Entity, Column } from 'typeorm';

@Entity('cp_user_log')
export class CpUserLog {
  @Column({ type: 'int', nullable: true })
  id_user!: number | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  ipAdd!: string | null;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
  })
  time_stamp!: Date;
}