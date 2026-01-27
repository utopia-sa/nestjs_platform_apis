import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterIdentifierDto } from './dto/register-identifier.dto';
import { LoginDto } from './dto/login-user.dto';
import { JwtAuthGuard } from './guards/auth.guard';
import { User } from './decorators/user.decorator';
import { ApiBearerAuth, ApiOkResponse } from '@nestjs/swagger';
import { LoginResponseDto } from './dto/response/login-response.dto';
import { RegisterInfoDto } from './dto/register-password.dto';
import { VerifyOtpDto } from './dto/verify-otp.dto';
import { ResetIdentifierDto } from './dto/reset/reset-identifier.dto';
import { ResetPasswordDto } from './dto/reset/reset-password.dto';
// import { RegisterAdminIdentifierDto } from './dto/create-admin.dto';
// import { Roles } from './decorators/role.decorator';
// import { RolesGuard } from './guards/role.guard';
// import { RoleEnum } from 'src/user/role.enum';
import { JwtPayload } from './payload/jwt.payload';
import { OptionalAuthGuard } from './guards/optional.guard';
import { Roles } from './decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { RolesGuard } from './guards/role.guard';
import { ConvertToAdminDto } from './dto/convert-to-admin';
// import { RegisterAdminIdentifierDto } from './dto/register-admin-invite.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('register-identifier')
  @UseGuards(OptionalAuthGuard)
  registerEmail(
    @Body() createUserDto: RegisterIdentifierDto,
    @User() user: JwtPayload,
  ) {
    return this.authService.registerIdentifier(createUserDto, user);
  }

  @Post('verify-register-otp')
  verifyOtp(@Body() verifyOtp: VerifyOtpDto) {
    return this.authService.verifyRegisterOtp(verifyOtp);
  }

  @Post('register')
  registerPassword(@Body() createUserDto: RegisterInfoDto) {
    return this.authService.registerPassword(createUserDto);
  }

  // @Post('invite-admin')
  // @ApiBearerAuth('Authorization')
  // @UseGuards(JwtAuthGuard)
  // inviteAdmin(
  //   @Body() createAdminDto: RegisterAdminIdentifierDto,
  //   @User() user: JwtPayload,
  // ) {
  //   return this.authService.inviteAdmin(createAdminDto, user);
  // }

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

  // @Post('register-admin')
  // @UseGuards(JwtAuthGuard, RolesGuard)
  // @Roles(RoleEnum.ADMIN)
  // registerAdmin(@Body() createAdminDto: RegisterAdminIdentifierDto) {
  //   return this.authService.registerAdmin(createAdminDto);
  // }

  @Post('convert-to-admin')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  convertToAdmin(
    @User() user: JwtPayload,
    @Body() createAdminDto: ConvertToAdminDto,
  ) {
    return this.authService.convertToAdmin(user, createAdminDto);
  }

  @Get('me')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard)
  getMe(@User() user: JwtPayload) {
    return this.authService.getMe(user);
  }
}
