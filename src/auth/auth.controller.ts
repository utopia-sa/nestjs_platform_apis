import { Controller, Post, Body, Get, UseGuards, Query } from '@nestjs/common';
import { AuthService } from './auth.service';
import { OtpFlowService } from './services/otp-flow.service';
import { PasswordResetService } from './services/password-reset.service';
import { AdminInviteService } from './services/admin-invite.service';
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
import { JwtPayload } from './payload/jwt.payload';
import { Roles } from './decorators/role.decorator';
import { RoleEnum } from '../user/role.enum';
import { RolesGuard } from './guards/role.guard';
import { ConvertToAdminDto } from './dto/convert-to-admin';
import { RegisterAdminIdentifierDto } from './dto/register-admin-invite.dto';
import { RegisterByInviteDto } from './dto/register-by-invite.dto';
import { UserResponseDto } from '../user/dto/response/user-response.dto';
import { OrganizationService } from './services/organization.service';
import { CreateAgentDto } from './dto/create-agent.dto';
import { PaginationQueryDto } from 'src/common';
import { ChangePasswordDto } from './dto/change-password.dto';

@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly otpFlowService: OtpFlowService,
    private readonly passwordResetService: PasswordResetService,
    private readonly adminInviteService: AdminInviteService,
    private readonly organizationService: OrganizationService,
  ) {}

  // ── Registration flow ───────────────────────────────────────

  @Post('register-identifier')
  registerEmail(@Body() createUserDto: RegisterIdentifierDto) {
    return this.authService.registerIdentifier(createUserDto);
  }

  @Post('verify-otp')
  verifyOtp(@Body() verifyOtp: VerifyOtpDto) {
    return this.otpFlowService.verifyOtp(verifyOtp);
  }

  @Post('register')
  registerPassword(@Body() createUserDto: RegisterInfoDto) {
    return this.authService.registerPassword(createUserDto);
  }

  // ── Login ───────────────────────────────────────────────────

  @Post('login')
  @ApiOkResponse({ type: LoginResponseDto })
  async login(@Body() loginDto: LoginDto): Promise<LoginResponseDto> {
    return this.authService.login(loginDto);
  }

  // ── Password reset flow (delegated to PasswordResetService) ─

  @Post('reset-identifier-password')
  resetIdentifierPassword(@Body() resetIdentifierDto: ResetIdentifierDto) {
    return this.passwordResetService.resetIdentifier(resetIdentifierDto);
  }

  @Post('reset-password')
  resetPassword(@Body() resetPasswordDto: ResetPasswordDto) {
    return this.passwordResetService.resetPassword(resetPasswordDto);
  }

  // ── Admin operations (delegated to AdminInviteService) ──────

  @Post('invite-admin')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  inviteAdmin(
    @User() user: JwtPayload,
    @Body() adminInviteDto: RegisterAdminIdentifierDto,
  ) {
    return this.adminInviteService.inviteAdmin(adminInviteDto, user);
  }

  @Post('register-by-invite')
  registerByInvite(@Body() dto: RegisterByInviteDto) {
    return this.adminInviteService.registerByInvite(dto);
  }

  @Post('convert-to-admin')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  convertToAdmin(
    @User() user: JwtPayload,
    @Body() createAdminDto: ConvertToAdminDto,
  ) {
    return this.adminInviteService.convertToAdmin(user, createAdminDto);
  }

  // ── Organization Admin operations ───────────────────────────

  @Post('create-agent')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  createAgent(@User() user: JwtPayload, @Body() dto: CreateAgentDto) {
    return this.organizationService.createAgent(dto, user);
  }

  @Get('get-agents')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ORGANIZATION_ADMIN)
  getAgents(
    @User() user: JwtPayload,
    @Query() queryParams: PaginationQueryDto,
  ) {
    return this.organizationService.getAgents(user, queryParams);
  }

  // ── User info ───────────────────────────────────────────────

  @Get('me')
  @ApiBearerAuth('Authorization')
  @ApiOkResponse({ type: UserResponseDto })
  @UseGuards(JwtAuthGuard)
  getMe(@User() user: JwtPayload): Promise<UserResponseDto> {
    return this.authService.getMe(user);
  }

  @Post('change-password')
  @ApiBearerAuth('Authorization')
  @UseGuards(JwtAuthGuard)
  changePassword(
    @User() user: JwtPayload,
    @Body() changePasswordDto: ChangePasswordDto,
  ) {
    return this.authService.changePassword(user, changePasswordDto);
  }
}
