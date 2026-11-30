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
import { EtudiantsService } from './etudiants.service';
import { CreateEtudiantDto } from './dto/create-etudiant.dto';
import { UpdateEtudiantDto } from './dto/update-etudiant.dto';
import { Etudiant } from './entities/etudiant.entity';

@ApiTags('Etudiants')
@Controller('etudiants')
export class EtudiantsController {
  constructor(private readonly etudiantsService: EtudiantsService) {}

  @Post()
  @ApiOperation({ summary: 'Créer : étudiant' })
  @ApiCreatedResponse({ type: Etudiant })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiConflictResponse({ description: 'Email déjà utilisé' })
  create(@Body() dto: CreateEtudiantDto): Promise<Etudiant> {
    return this.etudiantsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister : étudiant' })
  @ApiOkResponse({ type: [Etudiant] })
  findAll(): Promise<Etudiant[]> {
    return this.etudiantsService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consulter par identifiant : étudiant' })
  @ApiOkResponse({ type: Etudiant })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Etudiant> {
    return this.etudiantsService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier : étudiant' })
  @ApiOkResponse({ type: Etudiant })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  @ApiConflictResponse({ description: 'Email déjà utilisé' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEtudiantDto,
  ): Promise<Etudiant> {
    return this.etudiantsService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer : étudiant' })
  @ApiNoContentResponse({ description: 'Suppression effectuée' })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.etudiantsService.remove(id);
  }
}
