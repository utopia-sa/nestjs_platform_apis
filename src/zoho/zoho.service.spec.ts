import { Test, TestingModule } from '@nestjs/testing';
import { ZohoService, CRM_PROVIDER } from './zoho.service';
import { CreateZohoAccountDto } from './dto/create-zoho-account.dto';
import { CreateZohoContactDto } from './dto/create-zoho-contact.dto';

describe('ZohoService', () => {
  let service: ZohoService;
  let crmProvider: any;

  beforeEach(async () => {
    const mockCrmProvider = {
      createAccount: jest.fn(),
      createContact: jest.fn(),
      listAccounts: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ZohoService,
        { provide: CRM_PROVIDER, useValue: mockCrmProvider },
      ],
    }).compile();

    service = module.get<ZohoService>(ZohoService);
    crmProvider = module.get(CRM_PROVIDER);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createAccount', () => {
    it('should call crmProvider.createAccount with data', async () => {
      const data: CreateZohoAccountDto = {
        Account_Name: 'Test',
        Website: 'test.com',
        Phone: '123',
        Billing_City: 'City',
      };
      crmProvider.createAccount.mockResolvedValue({ id: 'acc-1' });
      const result = (await service.createAccount(data)) as any;
      expect(crmProvider.createAccount).toHaveBeenCalledWith(data);
      expect(result.id).toBe('acc-1');
    });
  });

  describe('createContact', () => {
    it('should call crmProvider.createContact with data', async () => {
      const data: CreateZohoContactDto = {
        First_Name: 'John',
        Last_Name: 'Doe',
        Email: 'j@d.com',
        Phone: '123',
      };
      crmProvider.createContact.mockResolvedValue({ id: 'con-1' });
      const result = (await service.createContact(data)) as any;
      expect(crmProvider.createContact).toHaveBeenCalledWith(data);
      expect(result.id).toBe('con-1');
    });
  });

  describe('listAccounts', () => {
    it('should call crmProvider.listAccounts', async () => {
      crmProvider.listAccounts.mockResolvedValue([{ id: 'acc-1' }]);
      const result = await service.listAccounts();
      expect(crmProvider.listAccounts).toHaveBeenCalled();
      expect(result).toHaveLength(1);
    });
  });
});
