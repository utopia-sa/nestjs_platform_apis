import { Body, Controller, Post } from '@nestjs/common';
import { CreateFormDto } from './dto/create-form.dto';
import { FormService } from './form.service';

@Controller('form')
export class FormController {
  constructor(private landingService: FormService) {}
  @Post()
  createInstitute(@Body() formInfo: CreateFormDto) {
    // // console.log(user);
    // return user;
    return this.landingService.createForm(formInfo);
  }
}
