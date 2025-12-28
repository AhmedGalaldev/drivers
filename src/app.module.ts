import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DriverModule } from './drivers/drivers.module';
import { Driver } from './drivers/entity/deriver.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqlite',
      database: 'database.sqlite',
      entities: [Driver],
      synchronize: true,
    }),
    DriverModule,
  ],
})
export class AppModule {}
