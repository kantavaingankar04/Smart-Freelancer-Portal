import { Strategy } from 'passport-http-bearer';
import { UsersService } from '../users/users.service';
declare const FirebaseAuthStrategy_base: new (...args: [options: import("passport-http-bearer").IStrategyOptions] | []) => Strategy<import("passport-http-bearer").VerifyFunctions> & {
    validate(...args: any[]): unknown;
};
export declare class FirebaseAuthStrategy extends FirebaseAuthStrategy_base {
    private usersService;
    constructor(usersService: UsersService);
    validate(token: string): Promise<{
        id: string;
        email: string;
        firebaseUid: string;
        name: string | null;
        avatarUrl: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
export {};
