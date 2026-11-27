import { Test } from '@nestjs/testing';
import { AppController } from './app.controller';
import { AppService } from './app.service';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AppController],
      providers: [
        {
          provide: AppService,
          useValue: {
            health: jest.fn().mockResolvedValue({ status: 'ok', database: 'up' }),
          },
        },
      ],
    }).compile();

    controller = moduleRef.get(AppController);
  });

  it('returns ok from health', async () => {
    await expect(controller.health()).resolves.toEqual({
      status: 'ok',
      database: 'up',
    });
  });
});