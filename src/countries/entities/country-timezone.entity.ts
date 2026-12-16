import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Country } from "./country.entity";
import { Timezone } from "../../timezones/entities/timezone.entity";

@Entity({ name: 'country_timezone' })
export class CountryTimezone {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ default: 'active' })
    status: string;

    @ManyToOne(() => Country, (country) => country.countryTimezones, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'country_id', foreignKeyConstraintName: 'country_timezone_country_id' })
    country: Country;

    @ManyToOne(() => Timezone, (timezone) => timezone.countryTimezones, { nullable: false, onDelete: 'CASCADE' })
    @JoinColumn({ name: 'timezone_id', foreignKeyConstraintName: 'country_timezone_timezone_id' })
    timezone: Timezone;
}