import { Test, TestingModule } from '@nestjs/testing';
import { MailService, MAIL_PROVIDERS_MAP } from './mail.service';
import { MailProviderTypeEnum } from './providers/mail-providors.enum';
import { TemplateService } from '../template/template.service';
import { platformLanguageEnum } from 'src/utils/lang.enum';

describe('MailService', () => {
  let service: MailService;
  let templateService: any;
  let mockProvider: any;
  let providersMap: Map<MailProviderTypeEnum, any>;

  beforeEach(async () => {
    mockProvider = {
      sendMail: jest.fn().mockResolvedValue(true),
    };

    providersMap = new Map();
    providersMap.set(MailProviderTypeEnum.GMAIL, mockProvider);

    const mockTemplateService = {
      render: jest.fn().mockResolvedValue('<html>HTML CONTENT</html>'),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        MailService,
        { provide: MAIL_PROVIDERS_MAP, useValue: providersMap },
        { provide: TemplateService, useValue: mockTemplateService },
      ],
    }).compile();

    service = module.get<MailService>(MailService);
    templateService = module.get(TemplateService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('sendMail', () => {
    it('should send email using requested provider', async () => {
      const options = { to: 'test@test.com', subject: 'Test', html: '' };
      await service.sendMail(options, MailProviderTypeEnum.GMAIL);
      expect(mockProvider.sendMail).toHaveBeenCalledWith(options);
    });

    it('should fallback to GMAIL if requested provider is missing', async () => {
      const options = { to: 'test@test.com', subject: 'Test', html: '' };
      // Passing a non-existent provider (assuming Zoho is not in map)
      await service.sendMail(options, 'ZOHO' as MailProviderTypeEnum);
      expect(mockProvider.sendMail).toHaveBeenCalledWith(options);
    });

    it('should throw if even fallback GMAIL provider does not exist', async () => {
      providersMap.clear(); // Remove GMAIL fallback
      const options = { to: 'test@test.com', subject: 'Test', html: '' };

      expect(() =>
        service.sendMail(options, MailProviderTypeEnum.GMAIL),
      ).toThrow(
        `Mail Provider ${MailProviderTypeEnum.GMAIL} not found/registered.`,
      );
    });
  });

  describe('sendOtpMail', () => {
    it('should render template and send mail', async () => {
      await service.sendOtpMail(
        'test@test.com',
        '123456',
        10,
        MailProviderTypeEnum.GMAIL,
        platformLanguageEnum.EN,
      );

      expect(templateService.render).toHaveBeenCalledWith(
        expect.any(String),
        'otp-email.hbs',
        expect.objectContaining({
          lang: platformLanguageEnum.EN,
          isRTL: false,
          code: '123456',
          expiresInMinutes: 10,
        }),
      );

      expect(mockProvider.sendMail).toHaveBeenCalledWith(
        expect.objectContaining({
          to: 'test@test.com',
          subject: 'Your OTP Code from Utopia Company',
          html: '<html>HTML CONTENT</html>',
        }),
      );
    });

    it('should correctly set isRTL for AR language', async () => {
      await service.sendOtpMail(
        'test@test.com',
        '123456',
        10,
        MailProviderTypeEnum.GMAIL,
        platformLanguageEnum.AR,
      );

      expect(templateService.render).toHaveBeenCalledWith(
        expect.any(String),
        expect.any(String),
        expect.objectContaining({ isRTL: true }),
      );
    });
  });
});
