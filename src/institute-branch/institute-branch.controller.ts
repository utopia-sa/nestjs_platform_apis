import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { InstituteBranchesService } from './institute-branch.service';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import { ApiBody } from '@nestjs/swagger';

@Controller('i-branches')
export class InstituteBranchesController {
  constructor(private branchService: InstituteBranchesService) {}

  @Get('countries')
  getCountriesOfInstitutes() {
    return this.branchService.getCountriesOfInstitutes();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard)
  getInstituteBranchesById(@Param('id') id: string) {
    return this.branchService.getBranches(id);
  }

  @Post(':instituteId')
  @UseGuards(JwtAuthGuard)
  @ApiBody({ type: [CreateInstituteBranchDto] })
  addBranchToInstitute(
    @Param('instituteId') instituteId: string,
    @Body() branches: CreateInstituteBranchDto[],
  ) {
    return this.branchService.addBranch(instituteId, branches);
  }
}
