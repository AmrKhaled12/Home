/* eslint-disable prettier/prettier */
import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { GameUser } from './GameUser.entity';

@Entity('user_log')
export class UserLog {
  @Column({ type: 'int' })
  id_user!: number;

  @Column({ type: 'varchar', length: 48 })
  ip_address!: string;

  @Column({ type: 'int', default: 0 })
  count!: number;

  @Column({ type: 'datetime', default: () => 'CURRENT_TIMESTAMP' })
  time_stamp!: Date;

  @ManyToOne(() => GameUser)
  @JoinColumn({ name: 'id_user' })
  user!: GameUser;
}
