import { PackageEntity } from 'src/package/entities/package.entity';
import { FavoriteEntity } from './favorite.entity';
import { Repository } from 'typeorm';
import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { UserEntity } from 'src/user/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class FavoriteService {
  constructor(
    @InjectRepository(PackageEntity)
    private packageRepo: Repository<PackageEntity>,

    @InjectRepository(FavoriteEntity)
    private favoriteRepo: Repository<FavoriteEntity>,

    @InjectRepository(UserEntity)
    private userRepo: Repository<UserEntity>,
  ) {}

  async addOrRemoveFavorites(userId: string, packageId: string) {
    // can't declare 'package' as a var because its reserved

    const pkg = await this.packageRepo.findOne({ where: { id: packageId } });
    if (!pkg)
      throw new HttpException('package not found', HttpStatus.NOT_FOUND);

    //   const user = await this.userService.findOne(userId);
    //   if (!user) throw new HttpException('user not found', HttpStatus.NOT_FOUND);
    // console.log(userId)
    // if (!userId) throw new HttpException('user not found', HttpStatus.NOT_FOUND)

    const user = await this.userRepo.findOne({ where: { id: userId } });
    // console.log(user?.identifier)
    if (!user) throw new HttpException('user not found', HttpStatus.NOT_FOUND);

    const favExists = await this.favoriteRepo.findOne({
      where: { user: { id: userId }, package: { id: packageId } },
      withDeleted: true,
    });

    // fav exist in db but removed before
    if (favExists && favExists.deletedDate) {
      favExists.deletedDate = null;
      return await this.favoriteRepo.save(favExists);
    }

    // fav doesn't exist => create
    if (!favExists) {
      const fav = this.favoriteRepo.create({
        user,
        package: pkg,
      });
      return await this.favoriteRepo.save(fav);
    }

    // fav already in db and wasn't removed => softDelete
    if (favExists) {
      return await this.favoriteRepo.softDelete(favExists.id);
    }
  }

  /*
        async removeFromFavorites(userId: string, packageId: string) {
            const favorite = await this.favoriteRepo.findOne({
                where: {
                    user: { id: userId },
                    package: { id: packageId }
                }
            });
    
            if (!favorite) throw new HttpException('favorite not found', HttpStatus.NOT_FOUND);
    
            await this.favoriteRepo.softDelete(favorite.id);
        }
            */

  // async getUserFavorites(userId: string) {
  //   if (!userId)
  //     throw new HttpException('user not found', HttpStatus.NOT_FOUND);
  //   return await this.favoriteRepo.find({
  //     where: { user: { id: userId } },
  //     relations: { package: true },
  //   });
  //   // return await this.favoriteRepo.find({
  //   //   where: { user: { id: userId } },
  //   //   relations: {
  //   //     package: {
  //   //       course: {
  //   //         instituteBranch: {
  //   //           city: { country: true },
  //   //           assets: true,
  //   //           videos: true,
  //   //         },
  //   //         fees: { currency: true },
  //   //       },
  //   //       accommodation: {
  //   //         accommodationType: true,
  //   //         roomType: true,
  //   //         bathroomType: true,
  //   //         dietType: true,
  //   //         underAgeSupplementFee: { currency: true },
  //   //       },
  //   //       travelInsuranceFee: { currency: true },
  //   //       airportFee: { currency: true, airport: true, type: true },
  //   //       durationMaps: {
  //   //         duration: true,
  //   //         courseFee: { currency: true },
  //   //       },
  //   //     },
  //   //   },
  //   //   order: { createdDate: 'DESC' },
  //   // });
  // }
}
