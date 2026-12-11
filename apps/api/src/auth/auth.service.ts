import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { hash, verify } from '@node-rs/argon2';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly users: UsersService,
        private readonly jwt: JwtService,
    ) { }

    async register(dto: RegisterDto) {
        const passwordHash = await hash(dto.password);
        const user = await this.users.create(dto.email, passwordHash, dto.timezone);
        return this.issueToken(user.id);
    }

    async login(dto: LoginDto) {
        const user = await this.users.findByEmail(dto.email);
        const valid = user ? await verify(user.passwordHash, dto.password) : false;
        if (!user || !valid) {
            throw new UnauthorizedException('Invalid credanitals');
        }
        return this.issueToken(user.id);
    }

    private async issueToken(userId: string) {
        return { accessToken: await this.jwt.signAsync({ sub: userId }) };
    }
}