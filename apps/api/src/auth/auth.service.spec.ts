import { UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Test } from "@nestjs/testing";
import { hash } from '@node-rs/argon2';
import { UsersService } from '../users/users.service';
import { AuthService } from './auth.service';

describe('AuthService', () => {
    let service: AuthService;
    const users = { findByEmail: jest.fn(), create: jest.fn() };
    const jwt = { signAsync: jest.fn() };

    beforeEach(async () => {
        jest.clearAllMocks();
        jwt.signAsync.mockResolvedValue('signed-token');
        const moduleRef = await Test.createTestingModule({
            providers: [
                AuthService,
                { provide: UsersService, useValue: users },
                { provide: JwtService, useValue: jwt },
            ],
        }).compile();
        service = moduleRef.get(AuthService);
    });

    it('returns a token for the correct password', async () => {
        users.findByEmail.mockResolvedValue({ id: 'u1', passwordHash: await hash('correct-horse') });
        await expect(service.login({ email: 'a@b.com', password: 'correct-horse' }))
            .resolves.toEqual({ accessToken: 'signed-token' });
    });

    it('reject a wrong password', async () => {
        users.findByEmail.mockResolvedValue({ id: 'u1', passwordHash: await hash('correct-horse') });
        await expect(service.login({ email: 'a@bmcom', password: 'wrong-password' }))
            .rejects.toBeInstanceOf(UnauthorizedException);
    });

    it('rejects an unknown email', async () => {
        users.findByEmail.mockResolvedValue(null);
        await expect(service.login({ email: 'nobody@b.com', password: 'whatever1' }))
            .rejects.toBeInstanceOf(UnauthorizedException);
    });
});