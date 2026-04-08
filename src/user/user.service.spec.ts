import { Test, TestingModule } from '@nestjs/testing';
import { UserService } from './user.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { UserEntity } from './entities/user.entity';
import { PendingUserEntity } from './pending-user.entity';
import { B2C_ROLES, B2B_ROLES } from './role.enum';
import { PaginationResponseDto } from 'src/common/dto/pagination-response.dto';

describe('UserService', () => {
  let service: UserService;
  let userRepository: any;
  let pendingUserRepository: any;

  beforeEach(async () => {
    // Mocking the TypeORM repositories
    const mockUserRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
      findAndCount: jest.fn(),
      update: jest.fn(),
      exists: jest.fn(),
    };

    const mockPendingUserRepository = {
      create: jest.fn(),
      save: jest.fn(),
      findOne: jest.fn(),
      softDelete: jest.fn(),
    };

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UserService,
        {
          provide: getRepositoryToken(UserEntity),
          useValue: mockUserRepository,
        },
        {
          provide: getRepositoryToken(PendingUserEntity),
          useValue: mockPendingUserRepository,
        },
      ],
    }).compile();

    service = module.get<UserService>(UserService);
    userRepository = module.get(getRepositoryToken(UserEntity));
    pendingUserRepository = module.get(getRepositoryToken(PendingUserEntity));
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Instantiation', () => {
    it('should be defined', () => {
      expect(service).toBeDefined();
    });
  });

  describe('createUser', () => {
    it('should create and save a new user with a profile', async () => {
      const mockUserDto: any = { identifier: 'test@example.com' };
      const mockProfileDto: any = { name: 'Test User' };
      const role = B2C_ROLES.USER;

      const mockedCreatedEntity = {
        ...mockUserDto,
        profile: mockProfileDto,
        role,
      };
      userRepository.create.mockReturnValue(mockedCreatedEntity);
      userRepository.save.mockResolvedValue({
        id: '1',
        ...mockedCreatedEntity,
      });

      const result = await service.createUser(
        mockUserDto,
        mockProfileDto,
        role,
      );

      expect(userRepository.create).toHaveBeenCalledWith({
        ...mockUserDto,
        profile: { ...mockProfileDto },
        role: role,
      });
      expect(userRepository.save).toHaveBeenCalledWith(mockedCreatedEntity);
      expect(result.id).toBe('1');
    });
  });

  describe('findPendingUserByEmailOrPhone', () => {
    it('should find a pending user with deleted relations', async () => {
      const mockPendingUser = {
        id: 'pending-1',
        identifier: 'test@example.com',
      };
      pendingUserRepository.findOne.mockResolvedValue(mockPendingUser);

      const result = await service.findPendingUserByEmailOrPhone(
        'test@example.com',
        'test@example.com',
      );

      expect(pendingUserRepository.findOne).toHaveBeenCalledWith({
        where: [
          { identifier: 'test@example.com' },
          { identifier: 'test@example.com' },
        ],
        relations: { otps: true },
        withDeleted: true,
      });
      expect(result).toEqual(mockPendingUser);
    });
  });

  describe('updateUserRole', () => {
    it('should update the users role', async () => {
      userRepository.update.mockResolvedValue({ affected: 1 });

      await service.updateUserRole('user-1', B2C_ROLES.ADMIN);

      expect(userRepository.update).toHaveBeenCalledWith(
        { id: 'user-1' },
        { role: B2C_ROLES.ADMIN },
      );
    });
  });

  describe('getStudents', () => {
    it('should return a pagination response of students', async () => {
      const mockUsers = [{ id: '1', role: B2C_ROLES.USER }];
      const mockTotal = 1;

      userRepository.findAndCount.mockResolvedValue([mockUsers, mockTotal]);

      const result = await service.getStudents(
        10,
        1,
        'John',
        undefined,
        undefined,
      );

      expect(userRepository.findAndCount).toHaveBeenCalled();
      expect(result).toBeInstanceOf(PaginationResponseDto);
      expect(result.data).toEqual(mockUsers);
      expect(result.totalCount).toBe(mockTotal);
    });
  });

  describe('checkUserExist', () => {
    it('should return true if user exists', async () => {
      userRepository.exists.mockResolvedValue(true);

      const result = await service.checkUserExist('user-1');

      expect(userRepository.exists).toHaveBeenCalledWith({
        where: { id: 'user-1' },
      });
      expect(result).toBe(true);
    });

    it('should return false if user does not exist', async () => {
      userRepository.exists.mockResolvedValue(false);

      const result = await service.checkUserExist('invalid-id');

      expect(result).toBe(false);
    });
  });
});
