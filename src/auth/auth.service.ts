import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
} from '@nestjs/common';
import { RegisterDto } from './dto/register-user.dto';
import { UserService } from '../user/user.service';
import { CreateUserDto } from '../user/dto/create-user.dto';
import { RoleEnum } from '../user/role.enum';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login-user.dto';
import { JwtService } from '@nestjs/jwt';
import { UserEntity } from '../user/user.entity';
import { JwtPayload } from './payload/jwt.payload';
import { CreateProfileDto } from '../profile/dto/create-profile.dto';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { UserResponseDto } from 'src/user/dto/response/user-response.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async register(createUserDto: RegisterDto) {
    const isUserExist = await this.userService.findByEmailOrPhone(
      createUserDto.email,
      createUserDto.phone,
    );
    if (isUserExist) {
      throw new HttpException(
        'Account already exists with the provided credentials',
        HttpStatus.BAD_REQUEST,
      );
    }

    const user: CreateUserDto = createUserDto as CreateUserDto;
    user.role = RoleEnum.USER;
    user.password = await this.hashPassword(createUserDto.password);

    const profile: CreateProfileDto = createUserDto as CreateProfileDto;

    return this.userService.createUser(user, profile);
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.getUserWithPasswordByEmailOrPhone(
      loginDto.emailOrPhone,
    ); // Mock login logic
    // console.log(user);
    if (!user) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
      // return { message: 'Login successful', token: 'fake-jwt-token' }; // Placeholder response
    }

    const isPasswordValid = this.userService.comparePassword(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new HttpException('Invalid credentials', HttpStatus.UNAUTHORIZED);
    }

    const token = this.generateJwt(user);

    const result = new LoginResponseDto();
    result.message = 'Login successful';
    result.token = token;
    result.user = this.userService.toUserResponse(user);

    return result;
  }

  //   private generateToken(user: any): string {
  //     // Logic for token generation (JWT or other)
  //     return 'jwt-token'; // Placeholder for a generated token
  //   }

  async hashPassword(password: string) {
    if (password) {
      const salt = await bcrypt.genSalt(10);
      return await bcrypt.hash(password, salt);
    }
  }

  comparePassword(plain: string, hashedPassword: string): boolean {
    return bcrypt.compare(plain, hashedPassword);
  }

  generateJwt(user: UserResponseDto) {
    const payload: JwtPayload = {
      id: user.id,
      email: user.email,
      phone: user.phone,
      role: user.role,
      name: user.name,
    };
    // console.log('payload', payload);
    const token = this.jwtService.sign(payload);
    return token;
  }

  async validateUser(
    emailOrPhone: string,
    password: string,
  ): Promise<UserEntity> {
    const user: UserEntity | null =
      await this.userService.getUserWithPasswordByEmailOrPhone(emailOrPhone);
    if (!user) {
      throw new BadRequestException('User not found');
    }
    const isMatch: boolean = bcrypt.compareSync(password, user.password);
    if (!isMatch) {
      throw new BadRequestException('Password does not match');
    }
    return user;
  }
}
