import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './users.entity';

@Injectable()
export class UsersService {
    constructor(@InjectRepository(User) private readonly repo: Repository<User>) { }

    findByEmail(email: string) {
        return this.repo.findOneBy({ email: email.toLowerCase() });
    }

    findById(id: string) {
        return this.repo.findOneBy({ id });
    }

    async create(email: string, passwordHash: string, timezone?: string) {
        try {
            const user = this.repo.create({
                email: email.toLowerCase(),
                passwordHash,
                ...(timezone ? { timezone } : {}),
            });
            return await this.repo.save(user);
        } catch (e) {
            const err = e as { code?: string; driverError?: { code?: string } };
            if ((err.driverError?.code ?? err.code) === '23505') {
                throw new ConflictException('Email already registered');
            }
            throw e;
        }
    }
}