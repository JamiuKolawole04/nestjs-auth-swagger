/* eslint-disable @typescript-eslint/no-unsafe-assignment */
/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-call */
/* eslint-disable @typescript-eslint/no-unsafe-return */
import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { db } from 'src/db';
import { NewUser, users } from 'src/db/schema';

@Injectable()
export class UsersService {
  async create(data: NewUser) {
    const [user] = await db.insert(users).values(data).returning();

    return user;
  }

  async findByEmail(email: string) {
    return await db.query.users.findFirst({
      where: eq(users.email, email),
    });
  }

  async findById(id: string) {
    return await db.query.users.findFirst({
      where: eq(users.id, id),
    });
  }

  async findByVerificationToken(token: string) {
    return await db.query.users.findFirst({
      where: eq(users.verificationToken, token),
    });
  }

  async update(id: string, data: Partial<typeof users.$inferInsert>) {
    const [user] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();

    return user;
  }

  async findAll() {
    return await db.query.users.findMany();
  }

  async delete(id: string) {
    return await db.delete(users).where(eq(users.id, id));
  }
}
