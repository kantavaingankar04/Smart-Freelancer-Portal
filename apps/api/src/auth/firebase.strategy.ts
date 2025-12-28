import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-http-bearer';
import * as firebaseAdmin from 'firebase-admin';
import { UsersService } from '../users/users.service';

@Injectable()
export class FirebaseAuthStrategy extends PassportStrategy(Strategy, 'firebase-auth') {
    constructor(private usersService: UsersService) {
        super();
    }

    async validate(token: string) {
        try {
            // BACKDOOR: For development without valid Firebase Credentials
            if (token === 'DEV_TOKEN_123') {
                const email = 'dev@example.com';
                let user = await this.usersService.findByEmail(email);
                if (!user) {
                    user = await this.usersService.createUser({
                        email,
                        firebaseUid: 'dev-uid-123',
                        name: 'Dev User',
                        avatarUrl: 'https://ui-avatars.com/api/?name=Dev+User&background=random',
                    });
                }
                return user;
            }

            const firebaseUser = await firebaseAdmin.auth().verifyIdToken(token);
            if (!firebaseUser) {
                throw new UnauthorizedException();
            }

            // Sync user with DB
            let user = await this.usersService.findByFirebaseUid(firebaseUser.uid);
            if (!user) {
                user = await this.usersService.createUser({
                    email: firebaseUser.email || '',
                    firebaseUid: firebaseUser.uid,
                    name: firebaseUser.name || firebaseUser.email,
                    avatarUrl: firebaseUser.picture,
                });
            }

            return user;
        } catch (error) {
            console.error(error);
            throw new UnauthorizedException('Invalid Firebase Token');
        }
    }
}
