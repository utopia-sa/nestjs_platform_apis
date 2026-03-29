import { Body, Controller, Patch, UseGuards } from '@nestjs/common';
import { B2BProfileService } from './b2b-profile.service';
import { User } from '../../auth/decorators/user.decorator';
import { JwtPayload } from '../../auth/payload/jwt.payload';
import { JwtAuthGuard } from '../../auth/guards/auth.guard';
import { UpdateBusinessProfileDto } from './dto/update-b2b-profile.dto';

@Controller('business-profile')
export class B2BProfileController {
  constructor(private b2bProfileService: B2BProfileService) {}

  @Patch()
  @UseGuards(JwtAuthGuard)
  updateProfileB2B(
    @User() user: JwtPayload,
    @Body() updateProfile: UpdateBusinessProfileDto,
  ) {
    return this.b2bProfileService.updateProfileB2B(user, updateProfile);
  }
}
