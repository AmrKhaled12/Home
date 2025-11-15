/* eslint-disable prettier/prettier */
import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('user_auth')
export class UserAuth {
  @PrimaryColumn({ type: 'int' })
  id_user!: number;

  @Column({ type: 'varchar', length: 256 })
  auth_token!: string;
}
