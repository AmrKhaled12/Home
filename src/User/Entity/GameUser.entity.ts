/* eslint-disable prettier/prettier */
import { Entity, Column, PrimaryGeneratedColumn, Unique, PrimaryColumn } from 'typeorm';

@Entity('game_user')
@Unique(['email'])
@Unique(['user_name'])
export class GameUser {
  @PrimaryColumn({ type: 'varchar', length: 191 })
  id!: string;
  @PrimaryGeneratedColumn({ type: 'int' })
  id_user!: number;

  @Column({ type: 'int', width: 3, default: 0 })
  user_group!: number;

  @Column({ type: 'varchar', length: 15 })
  user_name!: string;

  @Column({ type: 'varchar', length: 50, nullable: true })
  user_password!: string | null;

  @Column({ type: 'varchar', length: 191, nullable: true })
  name?: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  enc_pass!: string | null;

  @Column({ type: 'varchar', length: 50 })
  email!: string;

  @Column({ type: 'int', width: 3, default: 0 })
  last_server!: number;

  @Column({
    type: 'datetime',
    default: () => 'CURRENT_TIMESTAMP',
  })
  join_date!: Date;

  @Column({ type: 'varchar', length: 16, nullable: true })
  external_type!: string | null;

  @Column({ type: 'int', nullable: true })
  external_id!: number | null;

  @Column({ type: 'int', default: 0 })
  panned!: number;

  @Column({ type: 'varchar', length: 16, nullable: true })
  rech_code!: string | null;

  @Column({ type: 'timestamp', nullable: true })
  emailVerified?: Date;

  @Column({ type: 'varchar', length: 191, nullable: true })
  image?: string;
}
