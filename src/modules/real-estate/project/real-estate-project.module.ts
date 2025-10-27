import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RealEstateProjectService } from './real-estate-project.service';
import { RealEstateProjectController } from './real-estate-project.controller';
import { RealEstateProject } from './entities/real-estate-project.entity';

@Module({
  imports: [TypeOrmModule.forFeature([RealEstateProject])],
  controllers: [RealEstateProjectController],
  providers: [RealEstateProjectService],
  exports: [RealEstateProjectService],
})
export class RealEstateProjectModule {}
