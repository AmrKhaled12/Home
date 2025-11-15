/* eslint-disable prettier/prettier */
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('_session')
export class Session {
  @PrimaryColumn({ type: 'varchar', length: 32 })
  id!: string;

  @Column({ type: 'int', default: 0 })
  access!: number;

  @Column({ type: 'text' })
  val!: string;
}
