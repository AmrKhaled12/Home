/* eslint-disable prettier/prettier */
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './User/user.module';
import { GameUser } from './User/Entity/GameUser.entity';
import { AuthModule } from '@thallesp/nestjs-better-auth';
import { auth } from './auth/auth.config';

@Module({
  imports: [ConfigModule.forRoot({
    isGlobal:true,
    envFilePath: '.env.dev',
  }),
    TypeOrmModule.forRootAsync({
      imports:[ConfigModule],
    inject: [ConfigService],
    useFactory: (config:ConfigService) => {
      return{
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        database: config.get<string>('DB_NAME'),
        type: 'mysql',
        entities: [GameUser],
        synchronize: false,
      }
}}),AuthModule.forRoot({ auth }),UserModule],
  controllers: [AppController],
  providers: [AppService],
  
})
export class AppModule {}
