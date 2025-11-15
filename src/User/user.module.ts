/* eslint-disable prettier/prettier */
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { GameUser } from "./Entity/GameUser.entity";
import { UserService } from "./user.service";
import { UserController } from "./user.controller";

@Module({
    imports: [TypeOrmModule.forFeature([GameUser])],
    controllers: [UserController],
    providers: [UserService],
    exports: [],
    })
export class UserModule {

    
}