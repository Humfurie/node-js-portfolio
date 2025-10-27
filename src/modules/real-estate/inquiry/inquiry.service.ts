import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  Inquiry,
  InquiryType,
  InquiryStatus,
} from './entities/inquiry.entity';
import { CreateInquiryDto } from './dto/create-inquiry.dto';
import { UpdateInquiryDto } from './dto/update-inquiry.dto';

@Injectable()
export class InquiryService {
  constructor(
    @InjectRepository(Inquiry)
    private inquiryRepository: Repository<Inquiry>,
  ) {}

  async create(createInquiryDto: CreateInquiryDto): Promise<Inquiry> {
    const inquiry = this.inquiryRepository.create(createInquiryDto);
    return this.inquiryRepository.save(inquiry);
  }

  async findAll(filters?: {
    status?: InquiryStatus;
    type?: InquiryType;
    propertyId?: number;
  }): Promise<Inquiry[]> {
    const query = this.inquiryRepository.createQueryBuilder('inquiry');

    if (filters?.status) {
      query.andWhere('inquiry.status = :status', { status: filters.status });
    }

    if (filters?.type) {
      query.andWhere('inquiry.inquiry_type = :type', { type: filters.type });
    }

    if (filters?.propertyId) {
      query.andWhere('inquiry.property_id = :propertyId', {
        propertyId: filters.propertyId,
      });
    }

    return query
      .leftJoinAndSelect('inquiry.property', 'property')
      .orderBy('inquiry.created_at', 'DESC')
      .getMany();
  }

  async findNew(): Promise<Inquiry[]> {
    return this.inquiryRepository.find({
      where: { status: InquiryStatus.NEW },
      relations: ['property'],
      order: { createdAt: 'DESC' },
    });
  }

  async findNeedsFollowUp(): Promise<Inquiry[]> {
    return this.inquiryRepository
      .createQueryBuilder('inquiry')
      .where(
        'inquiry.status = :new OR inquiry.status = :inProgress',
        {
          new: InquiryStatus.NEW,
          inProgress: InquiryStatus.IN_PROGRESS,
        },
      )
      .leftJoinAndSelect('inquiry.property', 'property')
      .orderBy('inquiry.created_at', 'ASC')
      .getMany();
  }

  async findOne(id: number): Promise<Inquiry> {
    const inquiry = await this.inquiryRepository.findOne({
      where: { id },
      relations: ['property'],
    });

    if (!inquiry) {
      throw new NotFoundException(`Inquiry with ID ${id} not found`);
    }

    return inquiry;
  }

  async update(
    id: number,
    updateInquiryDto: UpdateInquiryDto,
  ): Promise<Inquiry> {
    const inquiry = await this.findOne(id);
    Object.assign(inquiry, updateInquiryDto);
    return this.inquiryRepository.save(inquiry);
  }

  async markInProgress(id: number): Promise<Inquiry> {
    const inquiry = await this.findOne(id);
    inquiry.markInProgress();
    return this.inquiryRepository.save(inquiry);
  }

  async markResponded(id: number): Promise<Inquiry> {
    const inquiry = await this.findOne(id);
    inquiry.markResponded();
    return this.inquiryRepository.save(inquiry);
  }

  async markClosed(id: number): Promise<Inquiry> {
    const inquiry = await this.findOne(id);
    inquiry.markClosed();
    return this.inquiryRepository.save(inquiry);
  }

  async remove(id: number): Promise<void> {
    const inquiry = await this.findOne(id);
    await this.inquiryRepository.remove(inquiry);
  }

  async getStatistics(): Promise<any> {
    const total = await this.inquiryRepository.count();
    const newCount = await this.inquiryRepository.count({
      where: { status: InquiryStatus.NEW },
    });
    const inProgressCount = await this.inquiryRepository.count({
      where: { status: InquiryStatus.IN_PROGRESS },
    });
    const respondedCount = await this.inquiryRepository.count({
      where: { status: InquiryStatus.RESPONDED },
    });
    const closedCount = await this.inquiryRepository.count({
      where: { status: InquiryStatus.CLOSED },
    });

    return {
      total,
      new: newCount,
      inProgress: inProgressCount,
      responded: respondedCount,
      closed: closedCount,
    };
  }

  async bulkUpdate(ids: number[], status: InquiryStatus): Promise<void> {
    await this.inquiryRepository
      .createQueryBuilder()
      .update(Inquiry)
      .set({ status })
      .whereInIds(ids)
      .execute();
  }
}
