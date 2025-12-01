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
import { UpdateProfileDto } from './dto/update-profile.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('profile')
export class ProfileController {
  constructor(private profileService: ProfileService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: JwtPayload) {
    return this.profileService.getProfile(user.id);
  }

  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfile(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateProfileDto,
  ) {
    // console.log('Patch');
    return this.profileService.updateProfile(user, updateProfile);
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadProfileAvatar(
    @User() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
  ) {
    // console.log('POST AVATAR');
    return this.profileService.uploadAvatar(file, user);
  }
}
