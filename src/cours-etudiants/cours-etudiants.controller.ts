import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CoursEtudiantsService } from './cours-etudiants.service';
import { CreateCoursEtudiantDto } from './dto/create-cours-etudiant.dto';
import { UpdateCoursEtudiantDto } from './dto/update-cours-etudiant.dto';
import { CoursEtudiant } from './entities/cours-etudiant.entity';

@ApiTags('Cours-Etudiants')
@Controller('cours-etudiants')
export class CoursEtudiantsController {
  constructor(private readonly coursEtudiantsService: CoursEtudiantsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer : inscription' })
  @ApiCreatedResponse({ type: CoursEtudiant })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiConflictResponse({ description: 'Étudiant déjà inscrit à ce cours' })
  @ApiNotFoundResponse({ description: 'Étudiant ou cours introuvable' })
  create(@Body() dto: CreateCoursEtudiantDto): Promise<CoursEtudiant> {
    return this.coursEtudiantsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister : inscription' })
  @ApiOkResponse({ type: [CoursEtudiant] })
  findAll(): Promise<CoursEtudiant[]> {
    return this.coursEtudiantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consulter par identifiant : inscription' })
  @ApiOkResponse({ type: CoursEtudiant })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<CoursEtudiant> {
    return this.coursEtudiantsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier : inscription' })
  @ApiOkResponse({ type: CoursEtudiant })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  @ApiConflictResponse({ description: 'Étudiant déjà inscrit à ce cours' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoursEtudiantDto,
  ): Promise<CoursEtudiant> {
    return this.coursEtudiantsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer : inscription' })
  @ApiNoContentResponse({ description: 'Suppression effectuée' })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.coursEtudiantsService.remove(id);
  }
}
