import { Test, TestingModule } from '@nestjs/testing';
import { NestGSUserService } from './nest-g-s-user.service';

describe('NestGSUserService', () => {
  let service: NestGSUserService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [NestGSUserService],
    }).compile();

    service = module.get<NestGSUserService>(NestGSUserService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
