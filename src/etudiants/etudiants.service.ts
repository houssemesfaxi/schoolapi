import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { Etudiant } from './entities/etudiant.entity';

@Injectable()
export class EtudiantsService {
  constructor(
    @InjectRepository(Etudiant)
    private readonly etudiantRepository: Repository<Etudiant>,
  ) {}

  create(dto: CreateEtudiantDto): Promise<Etudiant> {
    return this.etudiantRepository.save(this.etudiantRepository.create(dto));
  }

  findAll(): Promise<Etudiant[]> {
    return this.etudiantRepository.find({ order: { id: 'ASC' } });
  }

  /** Retourne l'élément avec ses inscriptions. */
  async findOne(id: number): Promise<Etudiant> {
    const found = await this.etudiantRepository.findOne({
      where: { id },
      relations: { coursEtudiants: { cours: true } },
    });
    if (!found) throw this.notFound(id);
    return found;
  }

  async update(id: number, dto: UpdateEtudiantDto): Promise<Etudiant> {
    const existing = await this.etudiantRepository.findOneBy({ id });
    if (!existing) throw this.notFound(id);
    await this.etudiantRepository.save(
      this.etudiantRepository.merge(existing, dto),
    );
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    // Les inscriptions liées sont supprimées en cascade par la base.
    const { affected } = await this.etudiantRepository.delete(id);
    if (!affected) throw this.notFound(id);
  }

  private notFound(id: number): NotFoundException {
    return new NotFoundException(`Étudiant #${id} introuvable`);
  }
}
