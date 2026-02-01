import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectEntityManager, InjectRepository } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import {
  EntityManager,
  ILike,
  In,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { LexoRank } from '@dalet-oss/lexorank';
import { CreateInstituteBranchDto } from './dto/create-institute-branch.dto';
import { LocationService } from '../location/location.service';
import { InstituteEntity } from '../institute/institute.entity';

import { InstituteBranchVideosEntity } from './sub-entities/institute-branch-video.entity';
import { UploadAssetsService } from 'src/upload-assets/upload-assets.service';
// import { InstituteBranchImagesEntity } from './sub-entities/institute-branch-image.entity';
import { PaginationResponseDto } from 'src/utils/dto/pagination-response.dto';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { UploadVideoArrayDto } from './dto/upload-videos-array.dto';
import { AssetEntity } from 'src/upload-assets/assets.entity';
import { EditVideoDto } from './dto/edit-video.dto';
import { cascadeSoftDelete } from 'src/utils/typeorm/cascade-soft-delete.util';
import { buildCascadeRelationsObjectFromManager } from 'src/utils/typeorm/nested-relations.utils';
import { MoveImageDto } from './dto/arrange-image.dto';
import { searchQueryParamDto } from './dto/search-query.dto';
@Injectable()
export class InstituteBranchesService {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(InstituteEntity)
    private instituteRepository: Repository<InstituteEntity>,

    @InjectRepository(InstituteBranchVideosEntity)
    private instituteVideoRepo: Repository<InstituteBranchVideosEntity>,

    @InjectRepository(AssetEntity)
    private assetRepo: Repository<AssetEntity>,

    // @InjectRepository(InstituteBranchImagesEntity)
    // private instituteBranchImagesRepo: Repository<InstituteBranchImagesEntity>,

    private readonly locationService: LocationService,

    private readonly uploadAssetsService: UploadAssetsService,
  ) {}
  createBranchesEntity(
    branchesInfo: CreateInstituteBranchDto[],
    institute?: InstituteEntity,
  ) {
    const branchesEntities: InstituteBranchesEntity[] = [];

    for (const branch of branchesInfo) {
      const branchEntity = this.instituteBranchRepo.create({
        ...branch,
        city: { id: branch.cityId },
        institute: institute ? { id: institute?.id } : undefined,
      });
      branchesEntities.push(branchEntity);
    }
    return branchesEntities;
  }

  async getBranches(id: string) {
    return await this.instituteBranchRepo.findOne({
      where: { id },
      relations: {
        assets: true,
        videos: true,
        city: { country: true },
        courses: { fees: { currency: true } },
        accommodations: {
          accommodationType: true,
          roomType: true,
          bathroomType: true,
          dietType: true,
          underAgeSupplementFee: { currency: true },
          fees: { currency: true },
        },
        oneTimeFees: true,
        travelInsurance: { fees: true },
        airportFees: { airport: true, type: true },
        discounts: true,
      },
      order: { assets: { sortableKey: 'ASC' }, videos: { createdDate: 'ASC' } },
    });
  }

  async getAllBranches(
    branchId: string,
    limit: number,
    offset: number,
    searchString?: string,
    visibility?: boolean,
  ) {
    const where = searchString
      ? { name: ILike(`%${searchString}%`), visibility: visibility }
      : { visibility: visibility };
    const [items, total] = await this.instituteBranchRepo.findAndCount({
      take: limit,
      skip: (offset - 1) * limit,
      order: { name: 'ASC' },
      where: { institute: { id: branchId }, ...where },
    });
    return new PaginationResponseDto(items, total, items.length, offset);
  }
  async addBranch(instituteId: string, branches: CreateInstituteBranchDto[]) {
    console.log(instituteId);

    const institute = await this.instituteRepository.findOne({
      where: { id: instituteId },
    });

    if (!institute) {
      throw new HttpException('Institute Not Founded', HttpStatus.NOT_FOUND);
    }

    const branchesEntities = this.createBranchesEntity(branches, institute);
    return await this.instituteBranchRepo.save(branchesEntities);
  }

  async getBranchesOfInstitute(instituteId: string) {
    return await this.instituteBranchRepo.find({
      where: { institute: { id: instituteId } },
    });
  }

  async getBranchesOfMultipleInstitutes(institutesIds: string[]) {
    return await this.instituteBranchRepo.find({
      where: { institute: { id: In(institutesIds) } },
    });
  }

  async deleteMultipleBranchesUsingInstituteId(institutes: string[]) {
    await this.instituteBranchRepo.softDelete({
      institute: { id: In(institutes) },
    });
  }

  async getCountriesOfInstitutes() {
    return (
      this.instituteBranchRepo
        .createQueryBuilder('branch')
        .leftJoinAndSelect('branch.country', 'country')
        .select('country.id')
        .addSelect('country.name')
        .addSelect('country.nameAr')
        // ...add any other columns you need
        .distinct(true)
        .getRawMany()
    );
  }

  async uploadVideos(branchId: string, videosArray: UploadVideoArrayDto) {
    const isBranchExist = await this.instituteBranchRepo.exists({
      where: { id: branchId },
    });

    if (!isBranchExist) {
      throw new HttpException(
        'Institute Branch Not Founded',
        HttpStatus.NOT_FOUND,
      );
    }
    // if (!Array.isArray(videosArray)) {
    //   throw new HttpException(
    //     'videosArray must be an array',
    //     HttpStatus.BAD_REQUEST,
    //   );
    // }
    const { items } = videosArray;

    const videoEntities: InstituteBranchVideosEntity[] = [];

    for (const video of items) {
      videoEntities.push(
        this.instituteVideoRepo.create({
          instituteBranch: { id: branchId },
          ...video,
        }),
      );
    }
    return await this.instituteVideoRepo.save(videoEntities);
  }

  async getVideo(branchId: string, videoId: string) {
    return await this.instituteVideoRepo.findOne({
      where: { id: videoId, instituteBranch: { id: branchId } },
    });
  }

  // ... existing code ...

  async editVideo(branchId: string, editVideoDto: EditVideoDto) {
    const { id, ...updateData } = editVideoDto;
    const video = await this.instituteVideoRepo.findOne({
      where: { id, instituteBranch: { id: branchId } },
    });

    if (!video) {
      throw new HttpException('Video not found', HttpStatus.NOT_FOUND);
    }

    Object.assign(video, updateData);

    return this.instituteVideoRepo.save(video);
  }

  async softDeleteVideo(branchId: string, videoId: string) {
    const video = await this.instituteVideoRepo.findOne({
      where: { id: videoId, instituteBranch: { id: branchId } },
    });

    if (!video) {
      throw new HttpException('Video not found', HttpStatus.NOT_FOUND);
    }

    return await this.instituteVideoRepo.softDelete({ id: videoId });
  }
  // ... rest of code ...

  async uploadImagesToImageKit(
    user: JwtPayload,
    instituteBranchId: string,
    images: Express.Multer.File[],
  ) {
    const { id } = user;
    if (!images) {
      throw new HttpException(`images not exist`, HttpStatus.BAD_REQUEST);
    }
    const instituteBranchRecord = await this.instituteBranchRepo.findOne({
      where: { id: instituteBranchId },
      relations: { institute: true, assets: true },
      order: { assets: { sortableKey: 'ASC' } },
    });

    if (!instituteBranchRecord) {
      throw new HttpException(
        `the institute Branch is not exist`,
        HttpStatus.BAD_REQUEST,
      );
    }

    // const logoUrl = (
    //   await this.uploadAssetsService.uploadInstituteLogo(
    //     logo,
    //     instituteRecord.name,
    //   )
    // ).url;
    console.log(instituteBranchRecord.institute);

    const lastSortableKey =
      instituteBranchRecord.assets?.at(-1)?.sortableKey ||
      LexoRank.middle().toString();

    const uploadedImages =
      await this.uploadAssetsService.uploadInstituteBranchImages(
        id,
        images,
        instituteBranchRecord.institute.name,
        instituteBranchRecord.name,
        lastSortableKey,
      );

    console.log(uploadedImages);

    // const sortedImages: AssetEntity[] = [];
    // for (const uploadedImage of uploadedImages) {
    //   lastSortableKey = LexoRank.parse(lastSortableKey).genNext().toString();
    //   if (uploadedImage) {
    //     sortedImages.push({ ...uploadedImage, sortableKey: lastSortableKey });
    //   }
    // }

    const updatedInstituteBranch = this.instituteBranchRepo.create({
      id: instituteBranchRecord.id,
      assets: [
        ...(instituteBranchRecord.assets || []),
        ...(uploadedImages || []),
      ].filter((asset): asset is AssetEntity => !!asset), // filter out undefined
    });

    // console.log(uploadedImages);

    // const imageEntities: InstituteBranchImagesEntity[] = [];
    // for (const image of uploadedImages) {
    //   console.log(image);
    //   imageEntities.push(
    //     this.instituteBranchImagesRepo.create({
    //       imgUrl: image?.url,
    //       asset: { id: image?.id },
    //       instituteBranch: { id: instituteBranchId },
    //     }),
    //   );
    // }

    return await this.instituteBranchRepo.save(updatedInstituteBranch);
  }

  async softDeleteImage(branchId: string, imageId: string) {
    const assetRecord = await this.assetRepo.findOne({
      where: { id: imageId, instituteBranch: { id: branchId } },
    });

    if (!assetRecord) {
      throw new HttpException('image not found', HttpStatus.NOT_FOUND);
    }

    return await this.assetRepo.softDelete({ id: assetRecord.id });
  }

  async moveImageLexorank(branchId: string, body: MoveImageDto) {
    const branch = await this.instituteBranchRepo.findOne({
      where: { id: branchId },
      relations: { assets: true },
    });

    if (!branch) {
      throw new HttpException(`Branch Not Exist`, HttpStatus.BAD_REQUEST);
    }
    const assetsIds: string[] = [
      body.imageId,
      body.afterId,
      body.beforeId,
    ].filter((id): id is string => !!id);

    const assets = branch.assets.filter((asset) =>
      assetsIds.includes(asset.id),
    );

    // Sort by current order:
    assets.sort((a, b) => a.sortableKey.localeCompare(b.sortableKey));

    // Find the indices of target, before, and after
    const movedAssetIndex = assets.findIndex((a) => a.id === body.imageId);
    // const beforeIndex = assets.findIndex((a) => a.id === body.beforeId);
    // const afterIndex = assets.findIndex((a) => a.id === body.afterId);

    // // Determine new rank
    // const lexorankBefore =
    //   beforeIndex !== -1 ? assets[beforeIndex].sortableKey : null;
    // const lexorankAfter =
    //   afterIndex !== -1 ? assets[afterIndex].sortableKey : null;

    // const newRank = this.generateLexorank(lexorankBefore, lexorankAfter);
    const beforeIndex = assets.findIndex((a) => a.id === body.beforeId);
    const prevIndex = beforeIndex > 0 ? beforeIndex - 1 : -1;
    // For inserting at the start: prevIndex == -1
    const lexorankPrev =
      prevIndex !== -1 ? assets[prevIndex].sortableKey : null;
    const lexorankBefore =
      beforeIndex !== -1 ? assets[beforeIndex].sortableKey : null;
    const newRank = this.generateLexorank(lexorankPrev, lexorankBefore);

    // Update the moved asset's lexorank
    if (movedAssetIndex !== -1) {
      assets[movedAssetIndex].sortableKey = newRank;
      // Save changes to DB
      await this.assetRepo.save(assets[movedAssetIndex]);
    }

    return assets;
  }

  // generateLexorank(before: string | null, after: string | null): string {
  //   // If both before and after exist, generate midpoint (unchanged logic)
  //   if (before && after) {
  //     const mid = LexoRank.parse(before)
  //       .between(LexoRank.parse(after))
  //       .toString();
  //     console.log(mid);
  //     return mid;

  //     // const mid = (
  //     //   (BigInt('0x' + Buffer.from(before).toString('hex')) +
  //     //     BigInt('0x' + Buffer.from(after).toString('hex'))) /
  //     //   BigInt(2)
  //     // ).toString(16);
  //     // return Buffer.from(between, 'hex').toString();
  //   }
  //   // If inserting after an item
  //   if (before) {
  //     return before + 'a';
  //   }
  //   // If inserting before all items (move to first)
  //   if (after) {
  //     // Make sure the new key sorts before 'after'
  //     // Option 1: Prepend zero-width (if sequence is numbers, can use lower).
  //     // Option 2: Use a prefix that sorts before after's prefix (eg, '' or '!' or even '0' if your keys start with higher ascii).
  //     // We'll prepend '!' (ascii 33 is before '0')
  //     return '!' + after;
  //   }
  //   // If list is empty
  //   return 'a';
  // }
  generateLexorank(before: string | null, after: string | null): string {
    // If both before and after exist, insert between them
    if (before && after) {
      return LexoRank.parse(before).between(LexoRank.parse(after)).toString();
    }
    // If only before is set, insert after it (to the end)
    if (before) {
      return LexoRank.parse(before).between(LexoRank.max()).toString();
    }
    // If only after is set, insert before it (to the start)
    if (after) {
      return LexoRank.min().between(LexoRank.parse(after)).toString();
    }
    // If the list is empty, use the middle
    return LexoRank.middle().toString();
  }

  async getImage(branchId: string, imageId: string) {
    const institue = await this.instituteBranchRepo.findOne({
      where: { id: branchId, assets: { id: imageId } },
    });
    return institue?.assets;
  }

  async visibilityToggle(instituteBranchId: string) {
    const instituteBranch = await this.instituteBranchRepo.findOne({
      where: { id: instituteBranchId },
    });
    if (!instituteBranch)
      throw new HttpException(
        'institute Branch not found',
        HttpStatus.NOT_FOUND,
      );

    instituteBranch.visibility = !instituteBranch.visibility;
    return this.instituteBranchRepo.save(instituteBranch);
  }

  async deleteBranch(id: string) {
    // const relationPaths = buildNestedRelations(
    //   dataSource,
    //   InstituteBranchesEntity,
    // );
    const relations = buildCascadeRelationsObjectFromManager(
      this.entityManager,
      InstituteBranchesEntity,
    );
    console.log(relations);

    const branch = await this.instituteBranchRepo.findOne({
      where: { id: id },
      relations: relations,
    });
    if (!branch) {
      throw new HttpException(`Branch Not Founded`, HttpStatus.BAD_REQUEST);
    }
    await cascadeSoftDelete(this.entityManager, branch);

    return { message: 'Branch Has been Deleted With All Its items' };
  }

  async searchPublicInstitute(query: searchQueryParamDto) {
    const { destinationId, startingDate, age, durationPeriod, limit, offset } =
      query;

    const studentAge = Number(age);

    const [items, total] = await this.instituteBranchRepo.findAndCount({
      where: {
        city: { id: destinationId },
        courses: {
          startingDate: startingDate
            ? LessThanOrEqual(new Date(startingDate + 'T23:59:59.999Z'))
            : undefined,
          endingDate: startingDate
            ? MoreThanOrEqual(new Date(startingDate + 'T00:00:00.000Z'))
            : undefined,
          fees: {
            fromWeeks: durationPeriod
              ? LessThanOrEqual(durationPeriod)
              : undefined, //1
            toWeeks: durationPeriod
              ? MoreThanOrEqual(durationPeriod)
              : undefined, // 4
          },
          minimumAge: studentAge ? LessThanOrEqual(studentAge) : undefined,

          // instituteBranch:age<18?{accommodations:}:undefined
        },
        accommodations:
          studentAge < 18
            ? { accommodationType: { uniqueKey: 'home_stay' } }
            : undefined,
      },
      order: { assets: { sortableKey: 'ASC' } },
      relations: {
        city: { country: true },
        assets: true,
        courses: { fees: { currency: true } },
        discounts: true,
      },
      take: limit,
      skip: (offset - 1) * limit,
    });

    // const qb = this.instituteBranchRepo.createQueryBuilder('branch');
    // ... (removed commented out code for brevity and cleanness, or keep if preferred? I'll remove the dead raw SQL logic)
    return new PaginationResponseDto(items, total, items.length, offset);
  }
}
