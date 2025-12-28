import { Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { FirebaseAuthStrategy } from './firebase.strategy';
import { UsersModule } from '../users/users.module';
import { AuthController } from './auth.controller';

@Module({
    imports: [PassportModule, UsersModule],
    providers: [FirebaseAuthStrategy],
    exports: [PassportModule],
    controllers: [AuthController],
})
export class AuthModule { }
