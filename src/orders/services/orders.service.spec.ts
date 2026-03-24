import { Test, TestingModule } from '@nestjs/testing';
import { OrdersService } from './orders.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { OrderEntity } from '../orders.entity';
import { PaginationResponseDto } from '../../common/dto/pagination-response.dto';
import { ILike } from 'typeorm';

describe('OrdersService', () => {
  let service: OrdersService;
  let orderRepo: any;

  beforeEach(async () => {
    const mockOrderRepo = {
      findOne: jest.fn(),
      findAndCount: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        OrdersService,
        {
          provide: getRepositoryToken(OrderEntity),
          useValue: mockOrderRepo,
        },
      ],
    }).compile();

    service = module.get<OrdersService>(OrdersService);
    orderRepo = module.get(getRepositoryToken(OrderEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('getOrder', () => {
    it('should fetch a single order with its full deep relations', async () => {
      const mockOrder = { id: 'order-1', user: { id: 'user-1' } };
      orderRepo.findOne.mockResolvedValue(mockOrder);

      const result = await service.getOrder('order-1');

      expect(orderRepo.findOne).toHaveBeenCalledWith({
        where: { id: 'order-1' },
        relations: expect.any(Object),
        withDeleted: true,
      });
      expect(result).toEqual(mockOrder);
    });
  });

  describe('getAllOrders', () => {
    it('should return paginated orders without search criteria', async () => {
      const items = [{ id: 'order-1' }, { id: 'order-2' }];
      orderRepo.findAndCount.mockResolvedValue([items, 2]);

      const result = await service.getAllOrders({ limit: 10, offset: 1 });

      expect(orderRepo.findAndCount).toHaveBeenCalledWith({
        take: 10,
        skip: 0,
        where: {
          course: {
            instituteBranch: { name: undefined },
            name: undefined,
          },
        },
        relations: { course: { instituteBranch: true } },
        order: { createdDate: 'DESC' },
        withDeleted: true,
      });

      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data).toEqual(items);
      expect(result.totalCount).toBe(2);
    });

    it('should pass ILike to orderRepo when searchString is provided', async () => {
      const items = [{ id: 'order-1' }];
      orderRepo.findAndCount.mockResolvedValue([items, 1]);

      const result = await service.getAllOrders({
        limit: 10,
        offset: 1,
        searchString: 'english',
      });

      expect(orderRepo.findAndCount).toHaveBeenCalledWith(
        expect.objectContaining({
          where: {
            course: {
              instituteBranch: { name: ILike('%english%') },
              name: ILike('%english%'),
            },
          },
        }),
      );

      expect(result.data).toHaveLength(1);
    });
  });

  describe('getOrdersByInstituteBranch', () => {
    it('should return paginated orders filtered by branch ID', async () => {
      const items = [{ id: 'order-7' }];
      orderRepo.findAndCount.mockResolvedValue([items, 1]);

      const result = await service.getOrdersByInstituteBranch('branch-id-1', {
        limit: 5,
        offset: 2,
      });

      expect(orderRepo.findAndCount).toHaveBeenCalledWith({
        take: 5,
        skip: 5, // (offset - 1) * limit => (2 - 1) * 5
        where: expect.objectContaining({
          course: {
            instituteBranch: {
              id: 'branch-id-1',
              name: undefined,
            },
            name: undefined,
          },
        }),
        relations: { package: true, course: true },
        order: { createdDate: 'DESC' },
        withDeleted: true,
      });

      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.totalCount).toBe(1);
    });
  });
});
