import { IsNumber, IsString } from "class-validator";

export class CreateLeaderDto{
    
    @IsString()
    name: string;

    @IsNumber()
    countryID: number;
}