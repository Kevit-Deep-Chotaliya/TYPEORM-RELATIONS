import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Country } from "../../countries/entities/country.entity";

@Entity({ name: "cities" })
export class City {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ type: "text", nullable: true })
    description: string;

    @Column({ name: "country_id" })
    countryId: Number;

    @ManyToOne(() => Country, (country) => country.cities)
    @JoinColumn({ name: "country_id" })
    country: Country;
}