import { IsArray, IsInt, IsOptional, IsString } from "class-validator";

export class CreateTimezoneDto {

    @IsString()
    zone: string;

    @IsOptional()
    @IsInt()
    countryId?: number;

    @IsOptional()
    @IsArray()
    @IsInt({ each: true })
    countryIds?: number[];

    @IsOptional()
    @IsString()
    status?: string;
}