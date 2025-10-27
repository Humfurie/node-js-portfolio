import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Blog, BlogStatus } from './entities/blog.entity';
import { CreateBlogDto } from './dto/create-blog.dto';
import { UpdateBlogDto } from './dto/update-blog.dto';

@Injectable()
export class BlogService {
  constructor(
    @InjectRepository(Blog)
    private blogRepository: Repository<Blog>,
  ) {}

  async create(createBlogDto: CreateBlogDto): Promise<Blog> {
    const blog = this.blogRepository.create(createBlogDto);
    return this.blogRepository.save(blog);
  }

  async findAll(filters?: {
    status?: BlogStatus;
    search?: string;
  }): Promise<Blog[]> {
    const query = this.blogRepository.createQueryBuilder('blog');

    if (filters?.status) {
      query.andWhere('blog.status = :status', { status: filters.status });
    }

    if (filters?.search) {
      query.andWhere(
        '(blog.title ILIKE :search OR blog.content ILIKE :search)',
        { search: `%${filters.search}%` },
      );
    }

    return query
      .orderBy('blog.publishedAt', 'DESC')
      .addOrderBy('blog.createdAt', 'DESC')
      .getMany();
  }

  async findPublished(): Promise<Blog[]> {
    return this.blogRepository.find({
      where: { status: BlogStatus.PUBLISHED },
      order: { publishedAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Blog> {
    const blog = await this.blogRepository.findOne({ where: { id } });
    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }
    return blog;
  }

  async findBySlug(slug: string): Promise<Blog> {
    const blog = await this.blogRepository.findOne({ where: { slug } });
    if (!blog) {
      throw new NotFoundException(`Blog with slug ${slug} not found`);
    }

    // Increment view count
    blog.incrementViewCount();
    await this.blogRepository.save(blog);

    return blog;
  }

  async update(id: number, updateBlogDto: UpdateBlogDto): Promise<Blog> {
    const blog = await this.findOne(id);
    Object.assign(blog, updateBlogDto);
    return this.blogRepository.save(blog);
  }

  async remove(id: number): Promise<void> {
    const blog = await this.findOne(id);
    await this.blogRepository.softRemove(blog);
  }

  async restore(id: number): Promise<Blog> {
    const blog = await this.blogRepository.findOne({
      where: { id },
      withDeleted: true,
    });

    if (!blog) {
      throw new NotFoundException(`Blog with ID ${id} not found`);
    }

    return this.blogRepository.recover(blog);
  }
}
