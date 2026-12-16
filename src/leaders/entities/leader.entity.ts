import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "leaders" })
export class Leader {

    @PrimaryColumn()
    id: Number;

    @Column()
    name: string;
}