import { Test, TestingModule } from '@nestjs/testing';
import { CourseFeeService } from './course-fee.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CourseFeeEntity } from '../course-fee.entity';
import { HttpException, HttpStatus } from '@nestjs/common';
import * as validator from 'class-validator';
import * as transformer from 'class-transformer';

// Spy on the actual implementations instead of mocking the entire library
jest.spyOn(validator, 'validateSync');
jest.spyOn(transformer, 'plainToInstance');

describe('CourseFeeService', () => {
  let service: CourseFeeService;
  let courseFeeRepo: any;

  beforeEach(async () => {
    const mockCourseFeeRepo = {
      create: jest
        .fn()
        .mockImplementation((dto) => ({ ...dto, isEntity: true })),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CourseFeeService,
        {
          provide: getRepositoryToken(CourseFeeEntity),
          useValue: mockCourseFeeRepo,
        },
      ],
    }).compile();

    service = module.get<CourseFeeService>(CourseFeeService);
    courseFeeRepo = module.get(getRepositoryToken(CourseFeeEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createCourseFeeEntities', () => {
    it('should create fee entities mapping currency and course ID', () => {
      const result = service.createCourseFeeEntities(
        [{ currencyId: 'cur-1', amount: 100 }] as any,
        'crs-1',
      );

      expect(courseFeeRepo.create).toHaveBeenCalledWith({
        currencyId: 'cur-1',
        amount: 100,
        currency: { id: 'cur-1' },
        course: { id: 'crs-1' },
      });
      expect(result).toHaveLength(1);
    });
  });

  describe('handleDeletingFees', () => {
    it('should mark deleted date', () => {
      const records = [{ id: 'f-1' }] as any[];
      const result = service.handleDeletingFees(records);

      expect(result[0].deletedDate).toBeInstanceOf(Date);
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

  describe('handleCreatingFees', () => {
    it('should validate and create new fees if valid', () => {
      (validator.validateSync as jest.Mock).mockReturnValue([]); // No errors
      (transformer.plainToInstance as jest.Mock).mockReturnValue({});

      const newFees = [{ currencyId: 'cur-1', amount: 200 }] as any;
      const result = service.handleCreatingFees(newFees);

      expect(courseFeeRepo.create).toHaveBeenCalled();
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

  describe('splitFeesToExistAndNotExist', () => {
    it('should separate fees by presence of ID', () => {
      const input = [{ id: '1' }, { currencyId: 'cur-1' }] as any[];
      const { newFees, existingFees } =
        service.splitFeesToExistAndNotExist(input);

      expect(newFees).toHaveLength(1);
      expect(existingFees).toHaveLength(1);
      expect(existingFees[0].id).toBe('1');
    });
  });

  describe('checkPricesDiscount', () => {
    it('should throw if both discount and percentage are provided', () => {
      expect(() => service.checkPricesDiscount(10, 50)).toThrow(
        'Provide only one of: discountPercentage or discountAmount.',
      );
    });

    it('should not throw if only one is provided', () => {
      expect(() => service.checkPricesDiscount(10, undefined)).not.toThrow();
      expect(() => service.checkPricesDiscount(undefined, 50)).not.toThrow();
      expect(() =>
        service.checkPricesDiscount(undefined, undefined),
      ).not.toThrow();
    });
  });
});
