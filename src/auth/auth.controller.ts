import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { LoginDto } from './dto/login-user.dto';
import { JwtAuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';
import { ApiOkResponse } from '@nestjs/swagger';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { RegisterPasswordDto } from './dto/register-password.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register-identifier')
  registerEmail(@Body() createUserDto: RegisterIdentifierDto) {
    return this.authService.registerIdentifier(createUserDto);
  }

  @Post('verify-otp')
  verifyOtp(@Body() verifyOtp: VerifyOtpDto) {
    return this.authService.verifyOtp(verifyOtp);
  }

  @Post('register-password')
  registerPassword(@Body() createUserDto: RegisterPasswordDto) {
    return this.authService.registerPassword(createUserDto);
  }

  @Post('login')
  @ApiOkResponse({ type: LoginResponseDto })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@User() user) {
    return user;
  }
}
