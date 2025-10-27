import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpertiseService } from './expertise.service';
import { ExpertiseController } from './expertise.controller';
import { Expertise } from './entities/expertise.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Expertise])],
  controllers: [ExpertiseController],
  providers: [ExpertiseService],
  exports: [ExpertiseService],
})
export class ExpertiseModule {}
