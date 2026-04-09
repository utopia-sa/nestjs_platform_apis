import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AccommodationService } from './accommodation.service';
import { AccommodationSubTypeService } from './services/accommodation-sub-type.service';
import { CreateBathroomTypeDto } from './dto/sub-types/create-bathroom-type.dto';
import { CreateRoomTypeDto } from './dto/sub-types/create-room-type.dto';
import { AccommodationTypeDto } from './dto/sub-types/create-accommodation-type.dto';
import { CreateAccommodationDto } from './dto/create-accommodation.dto';
import { CreateDietTypeDto } from './dto/sub-types/create-diet-type.dto';
import { convertStringBoolean } from '../utils/convert-string-boolean.util';
import {
  ApiBearerAuth,
  ApiBody,
  ApiExcludeEndpoint,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { Roles } from '../auth/decorators/role.decorator';
import { B2C_ROLES, B2B_ROLES, PLATFORM_ROLES } from '../user/role.enum';
import { JwtAuthGuard } from '../auth/guards/auth.guard';
import { RolesGuard } from '../auth/guards/role.guard';
import { PlatformsGuard } from '../auth/guards/platforms.guard';
import { Platforms } from '../auth/decorators/platforms.decorator';
import { PlatformEnum } from '../auth/platform.enum';
import { UpdateAccommodationDto } from './dto/update-accommodation.dto';

@Controller('accommodation')
@UseGuards(JwtAuthGuard, RolesGuard, PlatformsGuard)
@Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
@Platforms(PlatformEnum.B2C)
@ApiBearerAuth('Authorization')
export class AccommodationController {
  constructor(
    private readonly accommodationService: AccommodationService,
    private readonly subTypeService: AccommodationSubTypeService,
  ) {}

  // ── Sub-type endpoints (delegated to AccommodationSubTypeService) ──

  @Get('diet-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  dietTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.subTypeService.getDietTypes(isDefaultBoolean);
  }

  @Post('diet-type')
  @ApiExcludeEndpoint()
  createDietType(@Body() createDietTypeDto: CreateDietTypeDto) {
    return this.subTypeService.createDietType(createDietTypeDto);
  }

  @Get('bathroom-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  bathroomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.subTypeService.getBathroomTypes(isDefaultBoolean);
  }

  @Post('bathroom-type')
  @ApiExcludeEndpoint()
  createBathroomType(@Body() createBathroomType: CreateBathroomTypeDto) {
    return this.subTypeService.createBathroomType(createBathroomType);
  }

  @Get('room-type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  roomTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.subTypeService.getRoomType(isDefaultBoolean);
  }

  @Post('room-type')
  @ApiExcludeEndpoint()
  createRoomTypes(@Body() createRoomTypeDto: CreateRoomTypeDto) {
    return this.subTypeService.createRoomType(createRoomTypeDto);
  }

  @Get('type')
  @ApiQuery({ name: 'isDefault', required: false, type: String })
  accommodationTypes(@Query('isDefault') isDefault?: string) {
    const isDefaultBoolean = convertStringBoolean(isDefault);
    return this.subTypeService.getAccommodationType(isDefaultBoolean);
  }

  @Post('type')
  @ApiExcludeEndpoint()
  createAccommodationTypes(@Body() accommodationTypeDto: AccommodationTypeDto) {
    return this.subTypeService.createAccommodationType(accommodationTypeDto);
  }

  // ── Core accommodation endpoints (delegated to AccommodationService) ──

  @Post()
  createAccommodation(@Body() createAccommodationDto: CreateAccommodationDto) {
    return this.accommodationService.createAccommodation(
      createAccommodationDto,
    );
  }

  @Post(':id/toggle-visibility')
  @UseGuards(JwtAuthGuard, RolesGuard, PlatformsGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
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
  @ApiQuery({
    name: 'visibility',
    required: false,
    type: Boolean,
    description: 'Filter accommodations by visibility. If not sent, fetch all.',
    example: true,
  })
  getAccommodationOfInstitute(
    @Param('instituteBranchId') instituteBranchId: string,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    @Query('offset', new DefaultValuePipe(1), ParseIntPipe) offset: number,
    @Query('visibility')
    visibility?: boolean,
  ) {
    return this.accommodationService.getAccommodationOfInstitute(
      instituteBranchId,
      limit,
      offset,
      visibility,
    );
  }

  @Get(':id')
  @ApiParam({
    name: 'id',
    type: String,
    description: 'Unique identifier of the Accommodation to be fetched',
    example: '64dfbc7f9f1c2e8a4b1a1234',
  })
  getAccommodationById(@Param('id') accommodationId: string) {
    return this.accommodationService.getAccommodationById(accommodationId);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard, PlatformsGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  @ApiBody({ type: UpdateAccommodationDto })
  updateAccommodation(
    @Param('id') id: string,
    @Body() body: UpdateAccommodationDto,
  ) {
    return this.accommodationService.updateAccommodation(id, body);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard, PlatformsGuard)
  @Roles(PLATFORM_ROLES.DASHBOARD.ADMIN)
  @ApiParam({
    name: 'id',
    required: true,
    type: String,
    description: 'The ID of the accommodation to delete',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  deleteAccommodation(@Param('id') id: string) {
    return this.accommodationService.deleteAccommodation(id);
  }
}
