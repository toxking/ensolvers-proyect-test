import { IsOptional, IsString, IsBoolean, IsArray } from 'class-validator';

export class UpdateNoteDto {
  @IsString()
  @IsOptional()
  title?: string;

  @IsString()
  @IsOptional()
  content?: string;

  @IsBoolean()
  @IsOptional()
  archived?: boolean;

  @IsArray()
  @IsString({ each: true })
  @IsOptional()
  categories?: string[];
}
