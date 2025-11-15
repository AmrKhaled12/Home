/* eslint-disable prettier/prettier */
/* eslint-disable @typescript-eslint/no-unsafe-call */
import { Entity, Column, PrimaryColumn, ManyToOne, JoinColumn } from 'typeorm';
import { GameUser } from './GameUser.entity';

@Entity('external_log_g')
export class ExternalLogG {
  @PrimaryColumn({ type: 'varchar', length: 70 })
  id_google!: string;

  @Column({ type: 'int' })
  id_user!: number;

  @ManyToOne(() => GameUser)
  @JoinColumn({ name: 'id_user' })
  user!: GameUser;
}
