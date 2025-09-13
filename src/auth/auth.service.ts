import { Injectable } from '@nestjs/common';
import { RegisterDto } from './dto/register-user.dto';

@Injectable()
export class AuthService {
  register(createUserDto: RegisterDto) {
    return { message: 'User registered successfully', user: createUserDto };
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
