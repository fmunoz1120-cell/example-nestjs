import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Person } from './entity/person.entity';
import { CreatePersonDto } from './dto/create-person.dto';
import { User } from 'src/users/entity/user.entity';

@Injectable()
export class PersonsService {
  constructor(
    @InjectRepository(Person)
    private readonly repo: Repository<Person>,
    private dataSource: DataSource
  ) {}

  findAll() {
    return this.repo.find({ where: { status: 1 } });
  }

  findOne(id: string) {
    return this.repo.findOneBy({ id });
  }

  create(dto: CreatePersonDto) {
    const p = this.repo.create(dto as any);
    return this.repo.save(p);
  }

  async update(id: string, dto: Partial<CreatePersonDto>) {
    await this.repo.update(id, dto as any);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repo.update(id, { status: 0 } as any);
    return this.findOne(id);
  }

  async createWithUser(dto: CreatePersonDto) {
    // Usamos el método .transaction() directamente
    return await this.dataSource.transaction(async (manager) => {
    
    // 1. Extraemos el usuario del DTO principal
    const { user: userData, ...personaData } = dto;

    // 2. Registramos el Usuario primero
    const nuevoUsuario = manager.create(User, userData);
    const usuarioGuardado = await manager.save(nuevoUsuario);

    // 3. Registramos la Persona vinculada
    const nuevaPersona = manager.create(Person, {
      ...personaData,
      user: usuarioGuardado, // Asociamos el usuario recién creado
    });

    return await manager.save(nuevaPersona);
  });
  }
}
