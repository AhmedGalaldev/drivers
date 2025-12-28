import {
  Controller,
  Post,
  Get,
  Patch,
  Delete,
  Param,
  Body,
  UploadedFile,
  UseInterceptors,
  BadRequestException,
  ParseIntPipe,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { DriversService } from './drivers.service';
import { Driver } from './entity/deriver.entity';

@Controller('drivers')
export class DriverController {
  constructor(private readonly filesService: DriversService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  async upload(@UploadedFile() file: { buffer: Buffer }) {
    if (!file?.buffer) {
      throw new BadRequestException('CSV file is required');
    }

    const rowsInserted = await this.filesService.create(file.buffer);
    return {
      message: 'CSV imported successfully',
      rowsInserted,
    };
  }

  @Get()
  async getAll() {
    return this.filesService.getAllDrivers();
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.filesService.getDriverById(id);
  }

  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: Partial<Driver>,
  ) {
    return this.filesService.updateDriver(id, data);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    await this.filesService.deleteDriver(id);
    return { message: `Driver with id ${id} deleted successfully` };
  }
}
