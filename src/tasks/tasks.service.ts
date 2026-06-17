import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { and, eq } from 'drizzle-orm';

import { db } from 'src/db';
import { tasks } from 'src/db/schema';
import { CreateTaskDDto } from './dto/create-task.dto';

@Injectable()
export class TasksService {
  async findAllForUser(userId: string) {
    return db.query.tasks.findMany({
      where: eq(tasks.userId, userId),
    });
  }

  async create(userId: string, dto: CreateTaskDDto) {
    const [task] = await db
      .insert(tasks)
      .values({ ...dto, userId })
      .returning();

    return task;
  }

  async update(id: string, userId: string, data: Partial<CreateTaskDDto>) {
    const task = await db.query.tasks.findFirst({ where: eq(tasks.id, id) });

    if (!task) {
      throw new NotFoundException('Task not found.');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('You do not own this task.');
    }

    const [updated] = await db
      .update(tasks)
      .set({ ...data })
      .where(and(eq(tasks.id, id), eq(tasks.userId, userId)))
      .returning();

    return updated;
  }

  async delete(id: string, userId: string) {
    const task = await db.query.tasks.findFirst({
      where: eq(tasks.id, id),
    });

    if (!task) {
      throw new NotFoundException('Task not found.');
    }

    if (task.userId !== userId) {
      throw new ForbiddenException('You do not won this task.');
    }

    await db.delete(tasks).where(eq(tasks.id, id));

    return {
      message: 'Task deleted successfully.',
    };
  }
}
