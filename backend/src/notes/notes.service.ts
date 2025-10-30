import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, In, Repository } from 'typeorm';
import { Note } from './entities/note.entity';
import { CreateNoteDto } from './dto/create-note.dto';
import { UpdateNoteDto } from './dto/update-note.dto';
import { Category } from '../categories/entities/category.entity';

@Injectable()
export class NotesService {
  constructor(
    @InjectRepository(Note)
    private readonly noteRepository: Repository<Note>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
  ) {}

  private async preloadCategories(
    names: string[] | undefined,
  ): Promise<Category[]> {
    if (!names || names.length === 0) {
      return [];
    }
    const existingCategories = await this.categoryRepository.find({
      where: { name: In(names) },
    });

    const existingCategoryNames = existingCategories.map((c) => c.name);
    const newCategoryNames = names.filter(
      (name) => !existingCategoryNames.includes(name),
    );

    const newCategories = newCategoryNames.map((name) =>
      this.categoryRepository.create({ name }),
    );

    const savedNewCategories =
      await this.categoryRepository.save(newCategories);
    return [...existingCategories, ...savedNewCategories];
  }

  async create(createNoteDto: CreateNoteDto): Promise<Note> {
    const categories = await this.preloadCategories(createNoteDto.categories);
    const note = this.noteRepository.create({
      ...createNoteDto,
      categories,
    });
    return this.noteRepository.save(note);
  }

  async findAll(archived: boolean, categoryId?: string): Promise<Note[]> {
    const where: FindOptionsWhere<Note> = { archived };

    if (categoryId) {
      return this.noteRepository.find({
        where: {
          ...where,
          categories: { id: categoryId },
        },
        relations: ['categories'],
      });
    }

    return this.noteRepository.find({ where, relations: ['categories'] });
  }

  async findOne(id: string): Promise<Note> {
    const note = await this.noteRepository.findOne({
      where: { id },
      relations: ['categories'],
    });
    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    return note;
  }

  async update(id: string, updateNoteDto: UpdateNoteDto): Promise<Note> {
    const categories = await this.preloadCategories(updateNoteDto.categories);
    const note = await this.noteRepository.preload({
      id,
      ...updateNoteDto,
      categories,
    });

    if (!note) {
      throw new NotFoundException(`Note with ID ${id} not found`);
    }
    return this.noteRepository.save(note);
  }

  async remove(id: string): Promise<void> {
    const note = await this.findOne(id);
    await this.noteRepository.remove(note);
  }
}
