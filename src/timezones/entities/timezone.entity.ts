import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "timezones" })
export class Timezone {

    @PrimaryGeneratedColumn()
    id: Number;

    @Column({ unique: true })
    zone: string;
}