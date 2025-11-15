/* eslint-disable prettier/prettier */
import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('old_password')
export class OldPassword {
  @PrimaryColumn({ type: 'int' })
  id_user!: number;

  @PrimaryColumn({ type: 'int' })
  id_server!: number;

  @Column({ type: 'varchar', length: 60, nullable: true })
  old_pass!: string | null;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  time_stamp!: Date;
}
