import { Column, Entity, JoinColumn, OneToOne, PrimaryColumn } from "typeorm";
import { Country } from "../../countries/entities/country.entity";

@Entity({ name: "leaders" })
export class Leader {

    @PrimaryColumn()
    id: Number;

    @Column({ unique: true })
    name: string;

    @Column({ name: "country_id" })
    countryId: Number;

    @OneToOne(() => Country, (country) => country.leader)
    @JoinColumn({ name: "country_id" })
    country: Country;
}