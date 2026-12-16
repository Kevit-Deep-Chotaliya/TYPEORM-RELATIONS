import { ArrayNotEmpty, IsArray, IsInt, IsOptional, IsString } from "class-validator";

export class AddCountriesDto {
    @IsArray()
    @ArrayNotEmpty()
    @IsInt({ each: true })
    countryIds: number[];

    @IsOptional()
    @IsString()
    status?: string;
}
