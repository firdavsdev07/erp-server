import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskCategory } from './entities/task-category.entity';
import { CreateTaskCategoryDto } from './dto/create-task-category.dto';
import { UpdateTaskCategoryDto } from './dto/update-task-category.dto';

@Injectable()
export class TaskCategoriesService {
    constructor(
        @InjectRepository(TaskCategory)
        private repo: Repository<TaskCategory>,
    ) { }

    async create(dto: CreateTaskCategoryDto) {
        const existing = await this.repo.findOne({ where: { title: dto.title } });
        if (existing) throw new ConflictException('Category title already exists');
        const entity = this.repo.create(dto);
        return this.repo.save(entity);
    }

    findAll() {
        return this.repo.find();
    }

    async findOne(id: string) {
        const category = await this.repo.findOne({ where: { id } });
        if (!category) throw new NotFoundException('Category not found');
        return category;
    }

    async update(id: string, dto: UpdateTaskCategoryDto) {
        if (dto.title) {
            const existing = await this.repo.findOne({ where: { title: dto.title } });
            if (existing && existing.id !== id) {
                throw new ConflictException('Category title already exists');
            }
        }
        const category = await this.repo.preload({ id, ...dto });
        if (!category) throw new NotFoundException('Category not found');
        return this.repo.save(category);
    }

    async remove(id: string) {
        return this.repo.delete(id);
    }
}
