import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "timezones" })
export class Timezone {

    @PrimaryColumn()
    id: Number;

    @Column({ unique: true })
    zone: string;
}