import { Module } from '@nestjs/common';
import { Authservice } from './auth.service';
import { Authcontroller } from './auth.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { User, UserSchema } from './user.model';
import { LocalStrategy } from './authstrategies/localstrategy';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './authstrategies/jwt.strategies';
import { UserService } from './user.service';
//import {EmailModule} from '../email/email.module'
@Module({
  imports: [
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    PassportModule.register({ defaultStrategy: 'jwt' }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: { expiresIn: '3h' }
      })
    })
    //EmailModule,
  ],
  controllers: [Authcontroller],
  providers: [Authservice, UserService, LocalStrategy, JwtStrategy],
  exports: [PassportModule, UserService]
})
export class AuthModule {}
