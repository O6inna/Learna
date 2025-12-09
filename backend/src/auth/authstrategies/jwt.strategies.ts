import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { Strategy, ExtractJwt } from 'passport-jwt';
import { UserService } from '../user.service';
import { ConfigService } from '@nestjs/config';

interface JwtPayload {
  sub: string;
  email: string;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private userService: UserService,
    private configService: ConfigService
  ) {
    const secret = configService.get<string>('JWT_SECRET');
    console.log('VERIFY SECRET =', secret);
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>('JWT_SECRET')!
    });
  }

  async validate(payload: JwtPayload) {
    console.log('Payload.sub:', payload.sub);
    const user = await this.userService.findOneById(payload.sub);

    if (!user) {
      throw new UnauthorizedException('please login');
    }
    return user;
  }
}
