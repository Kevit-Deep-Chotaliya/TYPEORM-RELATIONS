import { Body, Controller, Post, Get } from '@nestjs/common';
import { LeadersService } from './leaders.service';
import { CreateLeaderDto } from './dto/create-leader.dto';

@Controller('leaders')
export class LeadersController {
    constructor(
        private readonly leadersService: LeadersService
    ){}

    @Post()
    create(@Body() dto: CreateLeaderDto) {
        return this.leadersService.create(dto);
    }

    @Get()
    findAll() {
        return this.leadersService.findAll();
    }
}
