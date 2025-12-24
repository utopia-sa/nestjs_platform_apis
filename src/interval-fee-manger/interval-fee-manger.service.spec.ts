import { Test, TestingModule } from '@nestjs/testing';
import { IntervalFeeMangerService } from './interval-fee-manger.service';

describe('IntervalFeeMangerService', () => {
  let service: IntervalFeeMangerService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [IntervalFeeMangerService],
    }).compile();

    service = module.get<IntervalFeeMangerService>(IntervalFeeMangerService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
