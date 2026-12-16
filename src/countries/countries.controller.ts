import { Controller, Post } from '@nestjs/common';
import { CountriesService } from './countries.service';
import { CreateCountryDto } from './dto/create-country.dto';

@Controller('countries')
export class CountriesController {
    constructor(
        private readonly countriesService: CountriesService
    ){}

    @Post()
    create(dto: CreateCountryDto) {
        return this.countriesService.create(dto);
    }
}
