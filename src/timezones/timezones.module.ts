import { Module } from '@nestjs/common';
import { TimezonesController } from './timezones.controller';
import { TimezonesService } from './timezones.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Timezone } from './entities/timezone.entity';
import { CountryTimezone } from '../countries/entities/country-timezone.entity';
import { Country } from '../countries/entities/country.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Timezone,
      CountryTimezone,
      Country,
    ])
  ],
  controllers: [TimezonesController],
  providers: [TimezonesService]
})
export class TimezonesModule {}
