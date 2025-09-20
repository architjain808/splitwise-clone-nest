// jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(configService: ConfigService) {
    const secret = configService.get<string>('JWT_SECRET') ?? 'your-secret-key';
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
    console.log('JWT Strategy initialized with secret:', secret ? 'SECRET_SET' : 'DEFAULT_SECRET');
    console.log('Actual secret value:', secret);
  }

  async validate(payload: any) {
    console.log('JWT payload received:', payload);

    if (!payload.sub || !payload.email) {
      console.log('Invalid payload structure:', payload);
      throw new UnauthorizedException('Invalid token payload');
    }

    const user = { user_id: payload.sub, user_email: payload.email };
    console.log('Validated user:', user);
    return user;
  }
}
