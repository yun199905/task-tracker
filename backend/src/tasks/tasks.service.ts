import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './task.entity';

@Injectable()
export class TasksService {
  constructor(@InjectRepository(Task) private taskRepo: Repository<Task>) {}

  findAll(): Promise<Task[]> {
    return this.taskRepo.find();
  }

  create(title: string): Promise<Task> {
    const task = this.taskRepo.create({ title });
    return this.taskRepo.save(task);
  }

  async toggle(id: number) {
    const task = await this.taskRepo.findOneBy({ id });

    if (!task) return null;
    task.done = !task.done;
    return this.taskRepo.save(task);
  }

  async remove(id: number) {
    const task = await this.taskRepo.findOneBy({ id });

    if (!task) return null;
    await this.taskRepo.delete({ id });
    return { success: true };
  }
}
