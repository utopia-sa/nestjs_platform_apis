import { Test, TestingModule } from '@nestjs/testing';
import { AccommodationFeeService } from './accommodation-fee.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { AccommodationFeeEntity } from '../accommodation-fee.entity';
import { IntervalFeeMangerService } from '../../interval-fee-manger/interval-fee-manger.service';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as intervalCheck from '../../utils/check-interval-week.util';
import * as validator from 'class-validator';
import * as transformer from 'class-transformer';

jest.spyOn(intervalCheck, 'areIntervalWeekValid');
jest.spyOn(validator, 'validateSync');
jest.spyOn(transformer, 'plainToInstance');

describe('AccommodationFeeService', () => {
  let service: AccommodationFeeService;
  let feeRepo: any;
  let intervalFeeManger: any;

  beforeEach(async () => {
    const mockFeeRepo = {
      create: jest
        .fn()
        .mockImplementation((dto) => ({ ...dto, isEntity: true })),
    };

    const mockIntervalFeeManger = {
      prepareIntervalFees: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AccommodationFeeService,
        {
          provide: getRepositoryToken(AccommodationFeeEntity),
          useValue: mockFeeRepo,
        },
        { provide: IntervalFeeMangerService, useValue: mockIntervalFeeManger },
      ],
    }).compile();

    service = module.get<AccommodationFeeService>(AccommodationFeeService);
    feeRepo = module.get(getRepositoryToken(AccommodationFeeEntity));
    intervalFeeManger = module.get(IntervalFeeMangerService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createFeeEntities', () => {
    it('should map flat DTOs to entities with correct nested currency relations', () => {
      const fees = [{ currencyId: 'cur-1', amount: 100 }] as any[];
      const result = service.createFeeEntities(fees);

      expect(feeRepo.create).toHaveBeenCalledWith({
        currencyId: 'cur-1',
        amount: 100,
        currency: { id: 'cur-1' },
      });
      expect(result).toHaveLength(1);
    });
  });

  describe('splitFeesToExistAndNotExist', () => {
    it('should split based on presence of ID field', () => {
      const fees = [{ id: 'f-1' }, { currencyId: 'cur-2' }] as any[];
      const { newFees, existingFeesToBeUpdated } =
        service.splitFeesToExistAndNotExist(fees);

      expect(newFees).toHaveLength(1);
      expect(existingFeesToBeUpdated).toHaveLength(1);
      expect(existingFeesToBeUpdated[0].id).toBe('f-1');
    });
  });

  describe('handleCreatingFees', () => {
    it('should validate and create new fees if valid', () => {
      (validator.validateSync as jest.Mock).mockReturnValue([]);
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});

      const newFees = [{ currencyId: 'cur-1', amount: 200 }] as any;
      const result = service.handleCreatingFees(newFees);

      expect(feeRepo.create).toHaveBeenCalled();
      expect(result).toHaveLength(1);
    });

    it('should throw an array of error messages if validation fails', () => {
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});
      (validator.validateSync as jest.Mock).mockReturnValue([
        { constraints: { min: 'Amount must be positive' } },
      ]);

      const newFees = [{ currencyId: 'cur-1', amount: -10 }] as any;

      expect(() => service.handleCreatingFees(newFees)).toThrow(
        new HttpException(['Amount must be positive'], HttpStatus.BAD_REQUEST),
      );
    });
  });

  describe('handleUpdatingFees', () => {
    it('should merge update DTOs into existing fee records', () => {
      const existing = [
        { id: 'f-1', amount: 10, currency: { id: 'c-1' } },
      ] as any[];
      const updates = [{ id: 'f-1', amount: 50 }] as any[];

      const { notTouchedFees, updatedRecords } = service.handleUpdatingFees(
        updates,
        existing,
      );

      expect(notTouchedFees).toHaveLength(0);
      expect(updatedRecords).toHaveLength(1);
      expect(updatedRecords[0].amount).toBe(50);
      expect(updatedRecords[0].currency.id).toBe('c-1');
    });

    it('should return untouched fees if not in updates', () => {
      const existing = [{ id: 'f-1', amount: 10 }] as any[];
      const { notTouchedFees, updatedRecords } = service.handleUpdatingFees(
        [],
        existing,
      );

      expect(notTouchedFees).toHaveLength(1);
      expect(updatedRecords).toHaveLength(0);
    });
  });

  describe('handleAccommodationFees', () => {
    it('should throw if interval weeks are invalid', () => {
      (intervalCheck.areIntervalWeekValid as jest.Mock).mockReturnValue(false);

      expect(() => service.handleAccommodationFees([], {} as any)).toThrow(
        new HttpException(
          'Accommodation fee intervals overlap or are invalid',
          HttpStatus.BAD_REQUEST,
        ),
      );
    });

    it('should split create and update existing records', () => {
      (intervalCheck.areIntervalWeekValid as jest.Mock).mockReturnValue(true);
      (validator.validateSync as jest.Mock).mockReturnValue([]);
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});

      const fees = [
        { currencyId: 'cur-1', amount: 100 },
        { id: 'f-1', amount: 50 },
      ];
      const existingEntity = {
        id: 'acc-1',
        fees: [
          { id: 'f-1', amount: 20, currency: { id: 'cur-2' } },
          { id: 'f-2', amount: 30 },
        ],
      };

      const result = service.handleAccommodationFees(
        fees as any,
        existingEntity as any,
      );

      // Should contain 1 new fee, 1 updated fee, and 1 untouched fee
      expect(result).toHaveLength(3);
    });
  });

  describe('prepareUpdatedFees', () => {
    it('should prepare interval fees flag invalid validations and create repo entities', () => {
      const updatedDto = [{ currencyId: 'cur-1' }];
      const existingFees = [{ currency: { id: 'cur-2' } }];

      const intervalResponse = [{ currencyId: 'cur-1' }]; // simulates returned prepared array
      intervalFeeManger.prepareIntervalFees.mockReturnValue(intervalResponse);
      (validator.validateSync as jest.Mock).mockReturnValue([]);

      const result = service.prepareUpdatedFees(
        updatedDto as any,
        existingFees as any,
      );

      expect(intervalFeeManger.prepareIntervalFees).toHaveBeenCalled();
      expect(feeRepo.create).toHaveBeenCalled();
      expect(result).toHaveLength(1);
    });

    it('should skip validation for deleted dates and throw on sync failure', () => {
      const preparedArray = [{ currency: { id: 'cur-1' } }];
      intervalFeeManger.prepareIntervalFees.mockReturnValue(preparedArray);

      (transformer.plainToInstance as jest.Mock).mockReturnValue({});
      (validator.validateSync as jest.Mock).mockReturnValue([
        { constraints: { min: 'Amount must be positive' } },
      ]);

      expect(() => service.prepareUpdatedFees([] as any, [] as any)).toThrow(
        new HttpException(['Amount must be positive'], HttpStatus.BAD_REQUEST),
      );
    });
  });
});
