/* eslint-disable prettier/prettier */
import { betterAuth } from 'better-auth';
import { typeormAdapter } from '@hedystia/better-auth-typeorm';
import { dataSource } from 'src/data-source';

export const auth = betterAuth({
  database: typeormAdapter(dataSource),   
  emailAndPassword: {
    enabled: true,
  },
  secret: process.env.BETTER_AUTH_SECRET!,
  basePath: '/auth',
});
