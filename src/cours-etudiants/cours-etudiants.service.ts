import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CoursService } from '../cours/cours.service';
import { EtudiantsService } from '../etudiants/etudiants.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';
import { CoursEtudiant } from './entities/cours-etudiant.entity';

@Injectable()
export class CoursEtudiantsService {
  constructor(
    @InjectRepository(CoursEtudiant)
    private readonly inscriptionRepository: Repository<CoursEtudiant>,
    private readonly etudiantsService: EtudiantsService,
    private readonly coursService: CoursService,
  ) {}

  async create(dto: CreateCoursEtudiantDto): Promise<CoursEtudiant> {
    await this.assertReferencesExist(dto);
    const { id } = await this.inscriptionRepository.save(
      this.inscriptionRepository.create(dto),
    );
    return this.findOne(id);
  }

  findAll(): Promise<CoursEtudiant[]> {
    return this.inscriptionRepository.find({
      relations: { etudiant: true, cours: true },
      order: { id: 'ASC' },
    });
  }

  async findOne(id: number): Promise<CoursEtudiant> {
    const inscription = await this.inscriptionRepository.findOne({
      where: { id },
      relations: { etudiant: true, cours: true },
    });
    if (!inscription) throw this.notFound(id);
    return inscription;
  }

  async update(
    id: number,
    dto: UpdateCoursEtudiantDto,
  ): Promise<CoursEtudiant> {
    // Chargée sans ses relations, pour que les nouveaux identifiants
    // ne soient pas écrasés par les anciens objets liés.
    const inscription = await this.inscriptionRepository.findOneBy({ id });
    if (!inscription) throw this.notFound(id);
    await this.assertReferencesExist(dto);
    await this.inscriptionRepository.save(
      this.inscriptionRepository.merge(inscription, dto),
    );
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const { affected } = await this.inscriptionRepository.delete(id);
    if (!affected) throw this.notFound(id);
  }

  /** Répond 404 si l'étudiant ou le cours référencé n'existe pas. */
  private async assertReferencesExist({
    etudiantId,
    coursId,
  }: UpdateCoursEtudiantDto): Promise<void> {
    if (etudiantId !== undefined) {
      await this.etudiantsService.findOne(etudiantId);
    }
    if (coursId !== undefined) {
      await this.coursService.findOne(coursId);
    }
  }

  private notFound(id: number): NotFoundException {
    return new NotFoundException(`Inscription #${id} introuvable`);
  }
}
