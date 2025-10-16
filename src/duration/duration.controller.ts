import { Controller, Get, Post, Body } from '@nestjs/common';
import { DurationService } from './duration.service';
import { CreateDurationDto } from './dto/create-duration.dto';

@Controller('durations')
export class DurationController {
  constructor(private readonly durationService: DurationService) {}

  @Get()
  findAll() {
    return this.durationService.findAll();
  }
  @Post()
  create(@Body() body: CreateDurationDto) {
    return this.durationService.create(body);
  }
}
