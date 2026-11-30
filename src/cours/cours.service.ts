import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { Cours } from './entities/cours.entity';

@Injectable()
export class CoursService {
  constructor(
    @InjectRepository(Cours)
    private readonly coursRepository: Repository<Cours>,
  ) {}

  create(dto: CreateCoursDto): Promise<Cours> {
    return this.coursRepository.save(this.coursRepository.create(dto));
  }

  findAll(): Promise<Cours[]> {
    return this.coursRepository.find({ order: { id: 'ASC' } });
  }

  /** Retourne l'élément avec ses inscriptions. */
  async findOne(id: number): Promise<Cours> {
    const found = await this.coursRepository.findOne({
      where: { id },
      relations: { coursEtudiants: { etudiant: true } },
    });
    if (!found) throw this.notFound(id);
    return found;
  }

  async update(id: number, dto: UpdateCoursDto): Promise<Cours> {
    const existing = await this.coursRepository.findOneBy({ id });
    if (!existing) throw this.notFound(id);
    await this.coursRepository.save(this.coursRepository.merge(existing, dto));
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    // Les inscriptions liées sont supprimées en cascade par la base.
    const { affected } = await this.coursRepository.delete(id);
    if (!affected) throw this.notFound(id);
  }

  private notFound(id: number): NotFoundException {
    return new NotFoundException(`Cours #${id} introuvable`);
  }
}
