// favorite.controller.ts
import { Controller, Post, Delete, Get, Param, UseGuards } from '@nestjs/common';
import { User } from 'src/auth/decorators/user.decorator';
import { FavoriteService } from './favorite.service';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { ApiOperation } from '@nestjs/swagger';

@Controller('favorites')
export class FavoriteController {
    constructor(private favoriteService: FavoriteService) { }

    @ApiOperation({ summary: 'add package to favorites' })
    @Post(':packageId')
    @UseGuards(JwtAuthGuard)
    async addOrRemoveFavorites(
        @Param('packageId') packageId: string,
        @User('id') userId: string
    ) {
        return await this.favoriteService.addOrRemoveFavorites(userId, packageId);
    }

    /* 
    @ApiOperation({ summary: 'removes package from favorites' })
    @Delete(':packageId')
    @UseGuards(JwtAuthGuard)
    async removeFromFavorites(
        @Param('packageId') packageId: string,
        @User('id') userId: string
    ) {
        return await this.favoriteService.removeFromFavorites(userId, packageId);
    }
    */

    @ApiOperation({ summary: 'fetches all the favorited packages to this user' })
    @Get()
    @UseGuards(JwtAuthGuard)
    async getUserFavorites(@User('id') userId: string) {
        return await this.favoriteService.getUserFavorites(userId);
    }
}