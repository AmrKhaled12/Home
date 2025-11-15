/* eslint-disable prettier/prettier */
import { Entity, Column } from 'typeorm';

@Entity('cp_log_fail')
export class CpLogFail {
  @Column({ type: 'int', nullable: true })
  id_user!: number | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  pass!: string | null;

  @Column({ type: 'varchar', length: 64, nullable: true })
  user_name!: string | null;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
  })
  time_stamp!: Date;
}