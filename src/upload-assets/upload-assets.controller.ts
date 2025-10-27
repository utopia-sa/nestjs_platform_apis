/* eslint-disable @typescript-eslint/no-unused-vars */
import {
  Controller,
  Post,
  UseInterceptors,
  UploadedFile,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { UploadAssetsService } from './upload-assets.service';

import Multer from 'multer';

@Controller('assets')
export class UploadAssetsController {
  constructor(private readonly service: UploadAssetsService) {}

  // @Post()
  // @UseInterceptors(FileInterceptor('file'))
  // upload(@UploadedFile() file: Express.Multer.File): unknown {
  //   return this.service.upload(file);
  // }

  // @Get()
  // findAll() {
  //   return this.service.fetchImageKitAssets();
  // }
}
