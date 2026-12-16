import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Leader } from './entities/leader.entity';
import { CreateLeaderDto } from './dto/create-leader.dto';

@Injectable()
export class LeadersService {
    constructor(
        @InjectRepository(Leader)
        private readonly leaderRepository: Repository<Leader>
    ){}

    async create(dto: CreateLeaderDto) {
        const leader = this.leaderRepository.create(dto);

        return await this.leaderRepository.save(leader);
    }

    async findAll() {
        return await this.leaderRepository.find({
            relations: {
                country: true,
            }
        })
    }
}
