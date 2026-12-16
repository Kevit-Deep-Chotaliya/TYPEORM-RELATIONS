import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { CountryTimezone } from "../../countries/entities/country-timezone.entity";

@Entity({ name: "timezones" })
export class Timezone {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    zone: string;

    @OneToMany(() => CountryTimezone, (ct) => ct.timezone, { cascade: true })
    countryTimezones: CountryTimezone[];
}