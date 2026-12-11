import { INestApplication, ValidationPipe } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import request from 'supertest';
import { DataSource } from "typeorm";
import { AppModule } from "../src/app.module";

describe('Auth (e2e)', () => {
    let app: INestApplication;
    let ds: DataSource;
    const creds = { email: 'user@example.com', password: 'password123' };

    beforeAll(async () => {
        if (!process.env.DATABASE_URL?.endsWith('_test')) {
            throw new Error('Refusing to run: DATABASE_URL must point at a *_test database');
        }
        const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
        app = moduleRef.createNestApplication();
        app.useGlobalPipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }));
        await app.init();
        ds = app.get(DataSource);
    });

    beforeEach(async () => {
        await ds.query('TRUNCATE "user" CASCADE');
    });

    afterAll(async () => {
        await app?.close();
    });

    const register = () => request(app.getHttpServer()).post('/auth/register').send(creds);

    it('registers and returns a token', async () => {
        const res = await register().expect(201);
        expect(res.body.accessToken).toEqual(expect.any(String));
    });

    it('rejects a duplicate email with 409', async () => {
        await register().expect(201);
        await register().expect(409);
    });

    it('rejects invalid input with 400', async () => {
        await request(app.getHttpServer())
            .post('/auth/register')
            .send({ email: 'not-an-email', password: 'short' })
            .expect(400);
    });

    it('logs in with the right password and rejects the wrong one', async () => {
        await register();
        await request(app.getHttpServer()).post('/auth/login').send(creds).expect(200);
        await request(app.getHttpServer())
            .post('/auth/login')
            .send({ ...creds, password: 'wrong-password' })
            .expect(401);
    });

    it('protects /auth/me', async () => {
        await request(app.getHttpServer()).get('/auth/me').expect(401);

        const { body } = await register();
        const res = await request(app.getHttpServer())
            .get('/auth/me')
            .set('Authorization', `Bearer ${body.accessToken}`)
            .expect(200);
        expect(res.body.email).toBe(creds.email);
        expect(res.body.passwordHas).toBeUndefined();
    });
});