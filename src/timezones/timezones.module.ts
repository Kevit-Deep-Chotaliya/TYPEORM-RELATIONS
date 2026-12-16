import { Module } from '@nestjs/common';
import { TimezonesController } from './timezones.controller';
import { TimezonesService } from './timezones.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Timezone } from './entities/timezone.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Timezone
    ])
  ],
  controllers: [TimezonesController],
  providers: [TimezonesService]
})
export class TimezonesModule {}
