/* eslint-disable prettier/prettier */
import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('rech_init')
export class RechInit {
  @PrimaryGeneratedColumn({ type: 'int' })
  id_trans!: number;

  @Column({ type: 'int' })
  id_player!: number;

  @Column({ type: 'int' })
  id_server!: number;

  @Column({ type: 'int' })
  id_offer!: number;

  @Column({ type: 'varchar', length: 32, nullable: true })
  server_name!: string | null;

  @Column({ type: 'varchar', length: 16 })
  rech_code!: string;

  @Column({ type: 'varchar', length: 32 })
  rech_date!: string;

  @Column({ type: 'int' })
  rech_price!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  time_stamp!: Date;

  @Column({ type: 'varchar', length: 128, nullable: true })
  secure_hash!: string | null;

  @Column({ type: 'tinyint', default: 0 })
  comp!: number;
}
