import { Column, Entity, OneToOne, PrimaryColumn } from "typeorm";
import { Leader } from "../../leaders/entities/leader.entity";

@Entity({ name: "countries" })
export class Country {

    @PrimaryColumn()
    id: Number;

    @Column({ unique: true })
    name: string;

    @OneToOne(() => Leader, (leader) => leader.country)
    leader: Leader;
}