import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InstituteBranchesEntity } from './institute-branch.entity';
import { Repository } from 'typeorm';
import { LexoRank } from '@dalet-oss/lexorank';
import { InstituteBranchVideosEntity } from './sub-entities/institute-branch-video.entity';
import { UploadAssetsService } from 'src/upload-assets/upload-assets.service';
import { JwtPayload } from 'src/auth/payload/jwt.payload';
import { UploadVideoArrayDto } from './dto/upload-videos-array.dto';
import { AssetEntity } from 'src/upload-assets/assets.entity';
import { EditVideoDto } from './dto/edit-video.dto';
import { MoveImageDto } from './dto/arrange-image.dto';
import { generateLexorank } from 'src/utils/rank.util';

@Injectable()
export class InstituteBranchMediaService {
  constructor(
    @InjectRepository(InstituteBranchesEntity)
    private instituteBranchRepo: Repository<InstituteBranchesEntity>,

    @InjectRepository(InstituteBranchVideosEntity)
    private instituteVideoRepo: Repository<InstituteBranchVideosEntity>,

    @InjectRepository(AssetEntity)
    private assetRepo: Repository<AssetEntity>,

    private readonly uploadAssetsService: UploadAssetsService,
  ) {}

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

    const updatedInstituteBranch = this.instituteBranchRepo.create({
      id: instituteBranchRecord.id,
      assets: [
        ...(instituteBranchRecord.assets || []),
        ...(uploadedImages || []),
      ].filter((asset): asset is AssetEntity => !!asset),
    });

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

    assets.sort((a, b) => a.sortableKey.localeCompare(b.sortableKey));

    const movedAssetIndex = assets.findIndex((a) => a.id === body.imageId);
    const beforeIndex = assets.findIndex((a) => a.id === body.beforeId);
    const prevIndex = beforeIndex > 0 ? beforeIndex - 1 : -1;

    const lexorankPrev =
      prevIndex !== -1 ? assets[prevIndex].sortableKey : null;
    const lexorankBefore =
      beforeIndex !== -1 ? assets[beforeIndex].sortableKey : null;
    const newRank = generateLexorank(lexorankPrev, lexorankBefore);

    if (movedAssetIndex !== -1) {
      assets[movedAssetIndex].sortableKey = newRank;
      await this.assetRepo.save(assets[movedAssetIndex]);
    }

    return assets;
  }

  async getImage(branchId: string, imageId: string) {
    const institue = await this.instituteBranchRepo.findOne({
      where: { id: branchId, assets: { id: imageId } },
    });
    return institue?.assets;
  }
}
