import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "countries" })
export class Country {

    @PrimaryColumn()
    id: Number;

    @Column()
    name: string;

    @Column({ type: "text", nullable: true })
    description: string;
}