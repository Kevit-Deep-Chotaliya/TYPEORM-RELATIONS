import { Column, Entity, JoinColumn, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Country } from "../../countries/entities/country.entity";

@Entity({ name: "leaders" })
export class Leader {

    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    name: string;

    @Column({ name: "country_id" })
    countryId: Number;

    @OneToOne(() => Country, (country) => country.leader)
    @JoinColumn({ name: "country_id" })
    country: Country;
}