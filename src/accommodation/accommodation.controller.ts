import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';
import { convertStringBoolean } from 'src/utils/convert-string-boolean.util';
import {
  ApiBearerAuth,
  ApiExcludeEndpoint,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { Roles } from 'src/auth/decorators/role.decorator';
import { RoleEnum } from 'src/user/role.enum';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { RolesGuard } from 'src/auth/guards/role.guard';

@Controller('accommodation')
@UseGuards(JwtAuthGuard, RolesGuard)
@Roles(RoleEnum.ADMIN)
export class AccommodationController {
  constructor(private accommodationService: AccommodationService) {}

  @Get('diet-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  @ApiBearerAuth('Authorization')
  dietTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getDietTypes(isDefaultBoolean);
  }

  @Post('diet-type')
  @ApiExcludeEndpoint()
  @ApiBearerAuth('Authorization')
  createDietType(@Body() createDietTypeDto: CreateDietTypeDto) {
    return this.accommodationService.createDietType(createDietTypeDto);
  }

  @Get('bathroom-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  @ApiBearerAuth('Authorization')
  bathroomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getBathroomTypes(isDefaultBoolean);
  }

  @Post('bathroom-type')
  @ApiExcludeEndpoint()
  @ApiBearerAuth('Authorization')
  createBathroomType(@Body() createBathroomType: CreateBathroomTypeDto) {
    return this.accommodationService.createBathroomType(createBathroomType);
  }

  @Get('room-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  @ApiBearerAuth('Authorization')
  roomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);

    return this.accommodationService.getRoomType(isDefaultBoolean);
  }

  @Post('room-type')
  @ApiExcludeEndpoint()
  @ApiBearerAuth('Authorization')
  createRoomTypes(@Body() createRoomTypeDto: CreateRoomTypeDto) {
    return this.accommodationService.createRoomType(createRoomTypeDto);
  }

  @Get('type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  @ApiBearerAuth('Authorization')
  accommodationTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.accommodationService.getAccommodationType(isDefaultBoolean);
  }

  @Post('type')
  @ApiExcludeEndpoint()
  @ApiBearerAuth('Authorization')
  createAccommodationTypes(@Body() accommodationTypeDto: AccommodationTypeDto) {
    return this.accommodationService.createAccommodationType(
      accommodationTypeDto,
    );
  }

  @Post()
  @ApiBearerAuth('Authorization')
  createAccommodation(@Body() createAccommodationDto: CreateAccommodationDto) {
    return this.accommodationService.createAccommodation(
      createAccommodationDto,
    );
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the accommodation to enable or disable visibility',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  visibilityToggle(@Param('id') id: string) {
    return this.accommodationService.visibilityToggle(id);
  }

  @Get('branch/:instituteBranchId')
  @ApiParam({
    name: 'instituteBranchId',
    type: String,
    description:
      'Unique identifier of the institute branch whose accommodations are to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiQuery({ name: 'limit', required: false, type: Number, example: 10 })
  @ApiQuery({ name: 'offset', required: false, type: Number, example: 1 })
  @ApiBearerAuth('Authorization')
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
  ) {
    // console.log(instituteBranchId);
    return this.accommodationService.getAccommodationOfInstitute(
      instituteBranchId,
      limit,
      offset,
    );
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the Accommodation to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  @ApiBearerAuth('Authorization')
  getAccommodationById(@Param('id') accommodationId: string) {
    console.log(accommodationId);
    return this.accommodationService.getAccommodationById(accommodationId);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(RoleEnum.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the accommodation to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  deleteCourse(@Param('id') id: string) {
    return this.accommodationService.deleteAccommodation(id);
  }
}
