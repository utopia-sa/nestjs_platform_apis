import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateFormDto } from './dto/create-form.dto';
import { LandingService } from './landing.service';

@Controller('landing')
export class LandingController {
  constructor(private landingService: LandingService) {}
  @Post()
  createInstitute(@Body() formInfo: CreateFormDto) {
    // console.log(user);
    // return user;
    return this.landingService.createForm(formInfo);
  }

  //
  @Get()
  admissionType() {
    return this.landingService.getAdmissionType();
  }

  // @Get('Countries')
  // allowedCountries() {
  //   return this.landingService.allowedCountries();
  // }
}
