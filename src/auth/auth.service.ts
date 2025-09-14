import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register-user.dto';
import { UserService } from 'src/user/user.service';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { RoleEnum } from 'src/user/role.enum';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(private userService: UserService) {}
  async register(createUserDto: RegisterDto) {
    const user: CreateUserDto = createUserDto as CreateUserDto;
    user.role = RoleEnum.USER;
    user.password = await this.hashPassword(createUserDto.password);
    return this.userService.createUser(user);
  }

  async hashPassword(password: string) {
    if (password) {
      const salt = await bcrypt.genSalt(10);
      return await bcrypt.hash(password, salt);
    }
  }

  comparePassword(plain: string, hashedPassword: string): boolean {
    return bcrypt.compare(plain, hashedPassword);
  }
  //   async login(loginDto: any) {
  //     const user = this.users.find((u) => u.username === loginDto.username); // Mock login logic
  //     if (user) {
  //       return { message: 'Login successful', token: this.generateToken(user) };
  //     }
  //     throw new Error('Invalid credentials');
  //   }

  //   private generateToken(user: any): string {
  //     // Logic for token generation (JWT or other)
  //     return 'jwt-token'; // Placeholder for a generated token
  //   }
}
