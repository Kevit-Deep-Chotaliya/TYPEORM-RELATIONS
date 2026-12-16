import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Timezone } from './entities/timezone.entity';
import { In, Repository } from 'typeorm';
import { CreateTimezoneDto } from './dto/create-timezone.dto';
import { AddCountriesDto } from './dto/add-countries.dto';
import { Country } from '../countries/entities/country.entity';
import { CountryTimezone } from '../countries/entities/country-timezone.entity';

@Injectable()
export class TimezonesService {
    constructor(
        @InjectRepository(Timezone)
        private readonly timezoneRepository: Repository<Timezone>,
        @InjectRepository(CountryTimezone)
        private readonly countryTimezoneRepository: Repository<CountryTimezone>,
        @InjectRepository(Country)
        private readonly countryRepository: Repository<Country>,
    ) { }

    private async findCountriesOrFail(countryIds: number[]): Promise<Country[]> {
        if (countryIds.length === 0) {
            return [];
        }

        const countries = await this.countryRepository.findBy({
            id: In(countryIds),
        });
        if (countries.length !== countryIds.length) {
            const foundIds = new Set(countries.map((c) => c.id));
            const missingIds = countryIds.filter((id) => !foundIds.has(id));
            throw new NotFoundException(`Countries not found: ${missingIds.join(', ')}`);
        }

        return countries;
    }

    async create(dto: CreateTimezoneDto) {
        const uniqueCountryIds = [
            ...new Set([
                ...(dto.countryId !== undefined ? [dto.countryId] : []),
                ...(dto.countryIds ?? []),
            ]),
        ];

        const existingTimezone = await this.timezoneRepository.findOne({
            where: { zone: dto.zone },
        });

        if (existingTimezone) {
            if (uniqueCountryIds.length === 0) {
                return await this.timezoneRepository.findOne({
                    where: { id: existingTimezone.id },
                    relations: {
                        countryTimezones: {
                            country: true,
                        },
                    },
                });
            }

            return await this.addCountries(existingTimezone.id, {
                countryIds: uniqueCountryIds,
                status: dto.status,
            });
        }

        const countries = await this.findCountriesOrFail(uniqueCountryIds);

        const timezone = this.timezoneRepository.create({
            zone: dto.zone,
            countryTimezones: countries.map((country) =>
                this.countryTimezoneRepository.create({
                    country,
                    ...(dto.status ? { status: dto.status } : {}),
                }),
            ),
        });

        return await this.timezoneRepository.save(timezone);
    }

    async addCountries(timezoneId: number, dto: AddCountriesDto) {
        const timezone = await this.timezoneRepository.findOne({
            where: { id: timezoneId },
        });
        if (!timezone) {
            throw new NotFoundException(`Timezone with id ${timezoneId} not found`);
        }

        const uniqueCountryIds = [...new Set(dto.countryIds)];
        const countries = await this.findCountriesOrFail(uniqueCountryIds);

        const existingLinks = await this.countryTimezoneRepository.find({
            where: {
                timezone: { id: timezoneId },
                country: { id: In(uniqueCountryIds) },
            },
            relations: {
                country: true,
            },
        });
        const existingCountryIds = new Set(existingLinks.map((link) => link.country.id));

        const newLinks = countries
            .filter((country) => !existingCountryIds.has(country.id))
            .map((country) =>
                this.countryTimezoneRepository.create({
                    timezone,
                    country,
                    ...(dto.status ? { status: dto.status } : {}),
                }),
            );

        if (newLinks.length > 0) {
            await this.countryTimezoneRepository.save(newLinks);
        }

        return await this.timezoneRepository.findOne({
            where: { id: timezoneId },
            relations: {
                countryTimezones: {
                    country: true,
                },
            },
        });
    }

    async findAll() {
        return await this.timezoneRepository.find({
            relations: {
                countryTimezones: {
                    country: true,
                },
            },
        });
    }
}
