import { UsersService } from '../users/users.service';
export declare class AuthController {
    private usersService;
    constructor(usersService: UsersService);
    getProfile(req: any): Promise<any>;
}
