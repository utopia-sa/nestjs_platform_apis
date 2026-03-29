import {
  Body,
  Controller,
  Get,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ProfileService } from './profile.service';
import { User } from '../auth/decorators/user.decorator';
import { JwtPayload } from '../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { UpdateProfileDto } from './dto/update/update-b2c-profile.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateBusinessProfileDto } from './dto/update/update-b2b-profile.dto';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: JwtPayload) {
    return this.profileService.getProfile(user.id);
  }

  @Patch('b2b')
  @UseGuards(JwtAuthGuard)
  updateProfileB2B(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateBusinessProfileDto,
  ) {
    return this.profileService.updateProfileB2B(user, updateProfile);
  }

  @Patch('b2c')
  @UseGuards(JwtAuthGuard)
  updateProfileB2C(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateProfileDto,
  ) {
    return this.profileService.updateProfileB2C(user, updateProfile);
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadProfileAvatar(
    @User() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.profileService.uploadAvatar(file, user);
  }
}
