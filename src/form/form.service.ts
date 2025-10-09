import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateFormDto } from './dto/create-form.dto';
import { FormEntity } from './form.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ZohoService } from 'src/zoho/zoho.service';
import { ConfigService } from 'src/config/config.service';
import { CreateZohoContactDto } from 'src/zoho/dto/create-zoho-contact.dto';
import { AdmissionTypeMap } from './admission.enum';

import { LocationService } from 'src/location/location.service';

@Injectable()
export class FormService {
  constructor(
    @InjectRepository(FormEntity)
    private formRepository: Repository<FormEntity>,
    private readonly zohoService: ZohoService,
    private readonly configService: ConfigService,
    private readonly locationService: LocationService,
  ) {}
  async createForm(formInfo: CreateFormDto) {
    const isCrmEnabled = this.configService.zoho.enabled;
    const formEntity = this.createFormEntity(formInfo, isCrmEnabled);
    const savedForm = await this.formRepository.save(formEntity);
    const zohoData = this.createZohoManipulation(formInfo);
    const zohoRes = await this.zohoService.createContact(zohoData);
    console.log(zohoRes);
    return savedForm;
  }

  createFormEntity(formInfo: CreateFormDto, isCrmEnabled: boolean) {
    return this.formRepository.create({
      ...formInfo,
      isPushedToCrm: isCrmEnabled,
    });
  }

  createZohoManipulation(formInfo: CreateFormDto) {
    const [firstName, ...rest] = formInfo.fullName.trim().split(' ');
    const lastName = rest.join(' ');

    const zohoContact: CreateZohoContactDto = {
      First_Name: firstName,
      Last_Name: lastName,
      Phone: formInfo.phone,
      Source_Type: 'Form API',
    };
    console.log(zohoContact);
    return zohoContact;
  }

  getAdmissionType(lang: string) {
    console.log('Lang', lang);
    const langUpper = lang.toUpperCase();
    if (!AdmissionTypeMap.has(langUpper)) {
      throw new HttpException('Lang Not Exist', HttpStatus.BAD_REQUEST);
    }

    console.log(AdmissionTypeMap.get(langUpper));

    return AdmissionTypeMap.get(langUpper);
  }

  async allowedCountries() {
    return await this.locationService.allowedCountries();
  }
}
