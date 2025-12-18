import { ApiProperty } from "@nestjs/swagger";
import { IsArray, IsNotEmpty, IsString, IsUUID } from "class-validator";

export class CreatePackageDto {

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        example: 'christmas package',
        description: 'title of the package'
    })
    title: string;

    @IsString()
    @ApiProperty({
        example: 'إسم الباكدج',
        description: 'وصف الباكدج بالعربي'
    })
    @IsNotEmpty()
    titleAr: string;

    @IsString()
    @ApiProperty({
        example: 'what the package has',
        description: 'what the package has'
    })
    @IsNotEmpty()
    description: string;

    @IsString()
    @IsNotEmpty()
    @ApiProperty({
        example: 'محتويات الباكدج',
        description: 'محتويات الباكدج بالعربي'
    })
    descriptionAr: string;

    // @IsString()
    // @IsNotEmpty()
    // branch: string;

    @IsString()
    @ApiProperty({
        example: 'English course',
        description: 'this package has x course'
    })
    @IsNotEmpty()
    course: string;

    @IsString()
    @ApiProperty({
        example: 'Private accommodation',
        description: 'this package has x accommodation'
    })
    @IsNotEmpty()
    accommodation: string;
}

