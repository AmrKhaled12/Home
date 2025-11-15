/* eslint-disable prettier/prettier */
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('rech_comp')
export class RechComp {
  @PrimaryGeneratedColumn({ type: 'int' })
  id_rech!: number;

  @Column({ type: 'int', nullable: true })
  id_trans!: number | null;

  @Column({ type: 'int' })
  id_offer!: number;

  @Column({ type: 'int' })
  id_player!: number;

  @Column({ type: 'int' })
  id_server!: number;

  @Column({ type: 'text', nullable: true })
  offer!: string | null;

  @Column({ type: 'int', nullable: true })
  amount!: number | null;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  time_stamp!: Date;

  @Column({ type: 'text', nullable: true })
  comp!: string | null;
}
