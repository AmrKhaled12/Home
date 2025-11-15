/* eslint-disable prettier/prettier */
// user.controller.ts
import { Controller, Get } from '@nestjs/common';
import { Session, type UserSession, AllowAnonymous } from '@thallesp/nestjs-better-auth';

@Controller()
export class UserController {

  @Get('me')
  getMe(@Session() session: UserSession) {
    return {
      message: 'user data:',
      user: session.user,  
    };
  }

  @Get('public')
  @AllowAnonymous()
  getPublic() {
    return { message: ' public' };
  }
}