import { Injectable } from '@nestjs/common';
import { CreatePersonDto } from './dto/create-person.dto';

@Injectable()
export class PersonsService {
  private persons: any[] = [];

  findAll() {
    return this.persons;
  }

  create(dto: CreatePersonDto) {
    const person = { id: this.persons.length + 1, ...dto };
    this.persons.push(person);
    return person;
  }
}
