import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { Person } from './entity/person.entity';
import { CreatePersonDto } from './dto/create-person.dto';
import { User } from '../users/entity/user.entity';

@Injectable()
export class PersonsService {
  constructor(
    @InjectRepository(Person)
    private readonly repo: Repository<Person>,
    private dataSource: DataSource,
  ) {}

  findAll() {
    return this.repo.find({ where: { status: 1 }, relations: ['gender'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['gender'] });
  }

  create(dto: CreatePersonDto) {
    const p = this.repo.create(dto as any);
    return this.repo.save(p);
  }

  async update(id: string, dto: Partial<CreatePersonDto>) {
    // 1. Ejecutamos el UPDATE directamente.
    // Guardamos el resultado para analizar cuántas filas se modificaron.
    const updateResult = await this.repo.update(id, dto);

    // 2. TypeORM devuelve un objeto 'affected'. 
    // Si es 0, significa que no encontró ningún registro con ese ID.
    if (updateResult.affected === 0) {
      throw new NotFoundException(`La persona con ID ${id} no existe`);
    }

    // 3. Hacemos el ÚNICO SELECT de la función para devolver el registro fresco.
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
