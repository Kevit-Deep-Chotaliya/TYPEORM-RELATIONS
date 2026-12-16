import { Column, Entity, OneToMany, OneToOne, PrimaryGeneratedColumn } from "typeorm";
import { Leader } from "../../leaders/entities/leader.entity";
import { City } from "../../cities/entities/city.entity";

@Entity({ name: "countries" })
export class Country {

    @PrimaryGeneratedColumn()
    id: Number;

    @Column({ unique: true })
    name: string;

    @OneToOne(() => Leader, (leader) => leader.country)
    leader: Leader;

    @OneToMany(() => City, (city) => city.country)
    cities: City[];
}