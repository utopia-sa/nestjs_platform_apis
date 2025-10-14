import {
  Body,
  Controller,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { ProgramsService } from './programs.service';
import { CreateProgramDto } from './dto/create-program.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { User } from 'src/auth/decorators/user.decorator';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';
import { RoleEnum } from 'src/user/role.enum';
import { Roles } from 'src/auth/decorators/role.decorator';

@Controller('programs')
export class ProgramsController {
  constructor(private programService: ProgramsService) {}
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  createProgram(
    @User() user: JwtPayload,
    @Body() createProgramDto: CreateProgramDto,
  ) {
    return this.programService.createProgram(user, createProgramDto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN, RoleEnum.MODERATOR)
  updateInstitute(
    @Param('id') id: string,
    @Body() programBody: Partial<CreateProgramDto>,
  ) {
    return this.programService.updateProgram(id, programBody);
  }
}
