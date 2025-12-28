import { Module } from '@nestjs/common';
import { DriverController } from './drivers.controller';
import { DriversService } from './drivers.service';
import { Driver } from './entity/deriver.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [DriverController],
  providers: [DriversService],
  imports: [TypeOrmModule.forFeature([Driver])],
})
export class DriverModule {}
