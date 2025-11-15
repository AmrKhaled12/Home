/* eslint-disable prettier/prettier */
import { DataSource } from 'typeorm';
import { GameUser } from './User/Entity/GameUser.entity';

export const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'elkaisar_home',
  entities: [GameUser],    
  synchronize: false,     
  logging: true,  
});

dataSource.initialize().catch((err) => console.error('DataSource Error:', err));