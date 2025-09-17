import {
  Controller,
  Get,
  //   Query,
  Param,
  Post,
  Body,
  Put,
  Delete,
  HttpCode,
  HttpStatus,
  ParseUUIDPipe,
  UseGuards,
  //   HttpException,
  //   NotFoundException,
} from '@nestjs/common';
import { CreateProfileDto } from './dto/create-profile-dto';
import { UpdateProfileDto } from './dto/update-profile-dto';
import { ProfilesService } from './profiles.service';
import type { UUID } from 'crypto';
import { ProfilesGuard } from './profiles.guard';

@Controller('profiles')
export class ProfilesController {
  constructor(private profilesService: ProfilesService) {}

  // GET /profiles
  @Get()
  findAll() {
    return this.profilesService.findAll();
  }
  //   @Get()
  //   findAll(@Query('location') location: string) {
  //     return [{ location }];
  //   }

  // GET /profiles/:id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: UUID) {
    // return { id };
    // throw new HttpException('Not Found', HttpStatus.NOT_FOUND);
    // throw new NotFoundException();
    return this.profilesService.findOne(id);
  }

  // POST /profiles
  @Post()
  create(@Body() createProfileDto: CreateProfileDto) {
    // return {
    //   name: createProfileDto.name,
    //   description: createProfileDto.description,
    // };

    return this.profilesService.create(createProfileDto);
  }

  // PUT /profiles/:id
  @Put(':id')
  update(
    @Param('id', ParseUUIDPipe) id: UUID,
    @Body() updateProfileDto: UpdateProfileDto,
  ) {
    // return {
    //   id,
    //   //   name: updateProfileDto.name,
    //   //   description: updateProfileDto.description,
    //   ...updateProfileDto,
    // };
    return this.profilesService.update(id, updateProfileDto);
  }

  // DELETE /profiles/:id
  @Delete(':id')
  @UseGuards(ProfilesGuard)
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: UUID) {
    // return { id };
    return this.profilesService.remove(id);
  }
}
