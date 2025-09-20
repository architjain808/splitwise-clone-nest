import { Module } from '@nestjs/common';
import { JwtAuthGuard } from './auth.guard';
import { JwtStrategy } from './jwt.strategy';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { ConfigModule, ConfigService } from '@nestjs/config';

@Module({
    imports: [
        PassportModule,
        JwtModule.registerAsync({
            imports: [ConfigModule],
            inject: [ConfigService],
            useFactory: (configService: ConfigService) => {
                const secret = configService.get<string>('JWT_SECRET') ?? 'your-secret-key';
                console.log('AuthModule JWT Secret:', secret ? 'SECRET_SET' : 'DEFAULT_SECRET');
                return {
                    secret: secret,
                    signOptions: { expiresIn: '1h' },
                };
            },
        }),
    ],
    providers: [JwtStrategy, JwtAuthGuard],
    exports: [JwtAuthGuard, JwtModule, JwtStrategy],
})
export class AuthModule {}
