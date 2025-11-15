/* eslint-disable prettier/prettier */
import { Entity, Column, PrimaryColumn } from 'typeorm';

@Entity('ip_info')
export class IpInfo {
  @PrimaryColumn({ type: 'varchar', length: 48 })
  ip!: string;

  @Column({ type: 'text', nullable: true })
  info!: string | null;

  @Column({ type: 'varchar', length: 32, nullable: true })
  countery!: string | null;

  @Column({ type: 'text', nullable: true })
  flag!: string | null;
}
