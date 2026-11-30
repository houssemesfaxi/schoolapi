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
import { CoursService } from './cours.service';
import { CreateCoursDto } from './dto/create-cours.dto';
import { UpdateCoursDto } from './dto/update-cours.dto';
import { Cours } from './entities/cours.entity';

@ApiTags('Cours')
@Controller('cours')
export class CoursController {
  constructor(private readonly coursService: CoursService) {}

  @Post()
  @ApiOperation({ summary: 'Créer : cours' })
  @ApiCreatedResponse({ type: Cours })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiConflictResponse({ description: 'Code de cours déjà utilisé' })
  create(@Body() dto: CreateCoursDto): Promise<Cours> {
    return this.coursService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister : cours' })
  @ApiOkResponse({ type: [Cours] })
  findAll(): Promise<Cours[]> {
    return this.coursService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consulter par identifiant : cours' })
  @ApiOkResponse({ type: Cours })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Cours> {
    return this.coursService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier : cours' })
  @ApiOkResponse({ type: Cours })
  @ApiBadRequestResponse({ description: 'Données invalides' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  @ApiConflictResponse({ description: 'Code de cours déjà utilisé' })
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCoursDto,
  ): Promise<Cours> {
    return this.coursService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Supprimer : cours' })
  @ApiNoContentResponse({ description: 'Suppression effectuée' })
  @ApiBadRequestResponse({ description: 'Identifiant invalide' })
  @ApiNotFoundResponse({ description: 'Ressource introuvable' })
  remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.coursService.remove(id);
  }
}
