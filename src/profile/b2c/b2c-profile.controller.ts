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
import { B2CProfileService } from './b2c-profile.service';
import { User } from '../../auth/decorators/user.decorator';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { UpdateB2CProfileDto } from './dto/update-b2c-profile.dto';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('client-profile')
export class B2CProfileController {
  constructor(private b2cProfileService: B2CProfileService) {}

  @Get()
  @UseGuards(JwtAuthGuard)
  getProfile(@User() user: JwtPayload) {
    return this.b2cProfileService.getProfile(user.id);
  }

  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfileB2C(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateB2CProfileDto,
  ) {
    return this.b2cProfileService.updateProfileB2C(user, updateProfile);
  }

  @Post('avatar')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('file'))
  uploadProfileAvatar(
    @User() user: JwtPayload,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.b2cProfileService.uploadAvatar(file, user);
  }
}
