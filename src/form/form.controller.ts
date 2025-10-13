import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateFormDto } from './dto/create-form.dto';
import { FormService } from './form.service';

@Controller('form')
export class FormController {
  constructor(private formService: FormService) {}
  @Post()
  createInstitute(@Body() formInfo: CreateFormDto) {
    // console.log(user);
    // return user;
    return this.formService.createForm(formInfo);
  }

  @Get()
  admissionType() {
    return this.formService.getAdmissionType();
  }

  @Get('Countries')
  allowedCountries() {
    return this.formService.allowedCountries();
  }
}
