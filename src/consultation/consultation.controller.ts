import {
  Body,
  Controller,
  DefaultValuePipe,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ConsultationService } from './consultation.service';
import { CreateConsultationDto } from './dto/create-consultation.dto';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiQuery,
} from '@nestjs/swagger';
import { Public } from 'src/auth/decorators/public.decorator';
import { CreateConsultationReplyDto } from './dto/create-consultation-reply.dto';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtPayload } from 'src/auth/payload/jwt.payload';

@Controller('Consultation')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
@ApiBearerAuth('Authorization')
export class ConsultationController {
  constructor(private readonly consultationService: ConsultationService) {}

  @Post()
  @Public()
  @ApiOperation({ summary: 'add new consultation' })
  async AddNewConsultation(@Body() dto: CreateConsultationDto) {
    return await this.consultationService.addNewConsolation(dto);
  }

  @Get()
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiQuery({ name: 'searchString', required: false, example: 'Canada' })
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    description: 'Filter consultations by visibility. If not sent, fetch all.',
    example: true,
  })
  async getAll(
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('searchString') searchString?: string,
    @Query('visibility') visibility?: boolean,
  ) {
    return await this.consultationService.getAll(
      limit,
      offset,
      searchString,
      visibility,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get consultation by ID' })
  async getConsultationById(@Param('id') id: string) {
    return await this.consultationService.getById(id);
  }

  @Post('reply/:consultationId')
  @ApiBody({ type: CreateConsultationReplyDto })
  @ApiOperation({ summary: 'add new consultation' })
  async AddConsultationReply(
    @User() user: JwtPayload,
    @Param('consultationId') consultationId: string,
    @Body() dto: CreateConsultationReplyDto,
  ) {
    return await this.consultationService.addConsolationReply(
      user,
      consultationId,
      dto,
    );
  }

  // @Delete(':id')
  // async removeConsultationById(@Param('id') id: string) {
  //   return await this.consultationService.removeConsultation(id);
  // }
}
