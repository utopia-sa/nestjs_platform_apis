import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { LoginDto } from './dto/login-user.dto';
import { JwtAuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';
import { ApiOkResponse } from '@nestjs/swagger';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { RegisterInfoDto } from './dto/register-password.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { ResetIdentifierDto } from './dto/reset/reset-identifier.dto';
import { ResetPasswordDto } from './dto/reset/reset-password.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register-identifier')
  registerEmail(@Body() createUserDto: RegisterIdentifierDto) {
    return this.authService.registerIdentifier(createUserDto);
  }

  @Post('verify-register-otp')
  verifyOtp(@Body() verifyOtp: VerifyOtpDto) {
    return this.authService.verifyRegisterOtp(verifyOtp);
  }

  @Post('register')
  registerPassword(@Body() createUserDto: RegisterInfoDto) {
    return this.authService.registerPassword(createUserDto);
  }

  @Post('login')
  @ApiOkResponse({ type: LoginResponseDto })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  @Post('reset-identifier-password')
  resetIdentifierPassword(@Body() resetIdentifierDto: ResetIdentifierDto) {
    return this.authService.resetIdentifier(resetIdentifierDto);
  }

  @Post('verify-reset-otp')
  verifyResetOtp(@Body() verifyOtp: VerifyOtpDto) {
    return this.authService.verifyResetOtp(verifyOtp);
  }

  @Post('reset-password')
  resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.authService.resetPassword(resetPasswordDto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  getMe(@User() user) {
    return user;
  }
}
