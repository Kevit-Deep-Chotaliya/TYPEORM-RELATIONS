import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { Repository } from 'typeorm';
import { CreateCountryDto } from './dto/create-country.dto';

@Injectable()
export class CountriesService {
    constructor(
        @InjectRepository(Country)
        private readonly countryRepository: Repository<Country>
    ){ }

    async create(dto: CreateCountryDto) {
        const country =  this.countryRepository.create(dto);

        return await this.countryRepository.save(country);
    }
    
    async findAll() {
        return this.countryRepository.find({
            relations: {
                cities: true,
                countryTimezones: {
                    timezone: true,
                },
                leader: true,
            }
        });
    }
}
