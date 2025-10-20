import { Body, Controller, Post } from '@nestjs/common';
import { CreateFormDto } from './dto/create-form.dto';
import { LandingService } from './landing.service';

@Controller('form')
export class LandingController {
  constructor(private landingService: LandingService) {}
  @Post()
  createInstitute(@Body() formInfo: CreateFormDto) {
    // console.log(user);
    // return user;
    return this.landingService.createForm(formInfo);
  }
}
