import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "cities" })
export class City {

    @PrimaryColumn()
    id: Number;

    @Column()
    name: string;

    @Column({ type: "text", nullable: true })
    description: string;
}