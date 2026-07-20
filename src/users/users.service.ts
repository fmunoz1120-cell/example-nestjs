import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entity/user.entity';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repo: Repository<User>,
  ) {}

  findAll() {
    return this.repo.find({ where: { status: 1 } });
  }

  async findById(id: string) {
    const user = await this.repo.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return user;
  }

  async findOneForLogin(username?: string) {
    const user = await this.repo.findOne({
      where: { username },
      select: ['id', 'username', 'password'],
    });

    if (!user) {
      throw new NotFoundException(
        `Usuario con username '${username}' no encontrado`,
      );
    }

    return user;
  }

  create(dto: CreateUserDto) {
    const u = this.repo.create(dto as any);
    return this.repo.save(u);
  }

  async update(id: string, dto: Partial<CreateUserDto>) {
    // No necesitas try/catch aquí.
    // Si findOne falla, Nest lanza 404.
    // Si save falla por duplicado, el Filtro lanza 409.

    const user = await this.findById(id);
    Object.assign(user, dto);
    return await this.repo.save(user);
  }

  async remove(id: string) {
    await this.repo.update(id, { status: 0 } as any);
    return this.findById(id);
  }
}
