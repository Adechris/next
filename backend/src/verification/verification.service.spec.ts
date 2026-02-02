import { Test, TestingModule } from '@nestjs/testing';
import { VerificationService } from './verification.service';

describe('VerificationService', () => {
  let service: VerificationService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VerificationService],
    }).compile();

    service = module.get<VerificationService>(VerificationService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should return SUCCESS for matching NIN and BVN data', async () => {
    const result = await service.verifyIdentity('12345678901', '22222222222');
    expect(result.status).toEqual('SUCCESS');
    expect(result.data.ninData.isValid).toBe(true);
  });

  it('should return FAILED for Invalid NIN', async () => {
    const result = await service.verifyIdentity('00000000000', '22222222222');
    expect(result.status).toEqual('FAILED');
    expect(result.reason).toEqual('Invalid NIN');
  });

  it('should return FAILED for BVN Not Found', async () => {
    const result = await service.verifyIdentity('12345678901', '99999999999');
    expect(result.status).toEqual('FAILED');
    expect(result.reason).toEqual('BVN Not Found');
  });

  it('should return FAILED for Data Mismatch', async () => {
    const result = await service.verifyIdentity('12345678901', '33333333333');
    expect(result.status).toEqual('FAILED');
    expect(result.reason).toEqual('Data Mismatch');
  });
});
