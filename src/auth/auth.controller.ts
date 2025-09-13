import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register-user.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() createUserDto: RegisterDto) {
    return this.authService.register(createUserDto);
  }

  //   @Post('login')
  //   async login(@Body() loginDto: any) {
  //     return this.authService.login(loginDto);
  //   }

  //   @Get('me')
  //   getMe(@Request() req: any) {
  //     return req.user; // Assume user object is attached by middleware
  //   }
}
