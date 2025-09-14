import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register-user.dto';
import { LoginDto } from './dto/login-user.dto';
import { RolesGuard } from './guards/role.guard';
import { Roles } from './decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { JwtAuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register')
  register(@Body() createUserDto: RegisterDto) {
    return this.authService.register(createUserDto);
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto) {
    console.log('HI IN LOGIN');
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  // @Roles(RoleEnum.ADMIN, RoleEnum.USER, RoleEnum.MODERATOR)
  getMe(@User() user) {
    // console.log(user);
    return user;
    // return req.user; // Assume user object is attached by middleware
  }
}
