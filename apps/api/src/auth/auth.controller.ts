import { Controller, Get, UseGuards, Request } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from '../users/users.service';

@Controller('auth')
export class AuthController {
    constructor(private usersService: UsersService) { }

    @UseGuards(AuthGuard('firebase-auth'))
    @Get('me')
    async getProfile(@Request() req: any) {
        return req.user;
    }
}
