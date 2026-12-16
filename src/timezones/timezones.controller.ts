import { Body, Controller, Get, Param, ParseIntPipe, Post } from '@nestjs/common';
import { TimezonesService } from './timezones.service';
import { CreateTimezoneDto } from './dto/create-timezone.dto';
import { AddCountriesDto } from './dto/add-countries.dto';

@Controller('timezones')
export class TimezonesController {
    constructor(
        private readonly timezonesService: TimezonesService
    ){}

    @Post()
    create(@Body() dto: CreateTimezoneDto) {
        return this.timezonesService.create(dto);
    }

    @Post(':id/countries')
    addCountries(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: AddCountriesDto,
    ) {
        return this.timezonesService.addCountries(id, dto);
    }

    @Get()
    findAll() {
        return this.timezonesService.findAll();
    }
}
