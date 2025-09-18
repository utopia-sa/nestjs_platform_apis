import { Body, Controller, Get, Patch, UseGuards } from '@nestjs/common';
import { ProfileService } from './profile.service';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { UpdateProfileDto } from './dto/update-profile.dto';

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
    console.log('Patch');
    return this.profileService.updateProfile(user, updateProfile);
  }
}
