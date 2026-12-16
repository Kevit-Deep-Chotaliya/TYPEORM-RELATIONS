import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CitiesModule } from './cities/cities.module';
import { CountriesModule } from './countries/countries.module';
import { LeadersModule } from './leaders/leaders.module';
import { TimezonesModule } from './timezones/timezones.module';

@Module({
  imports: [CitiesModule, CountriesModule, LeadersModule, TimezonesModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
