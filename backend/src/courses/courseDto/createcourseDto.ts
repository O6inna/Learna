import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsNumber,
  IsArray,
  ValidateNested,
  Min
} from 'class-validator';
import { Type } from 'class-transformer';
import { Difficulty } from '../course.model';

// Lesson DTO
export class CreateLessonDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsNumber()
  @Min(1)
  duration: number; // in minutes

  @IsOptional()
  @IsString()
  videoUrl?: string; // this will be added after Cloudinary upload
}

// Course DTO
export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsString()
  category?: string;

  @IsEnum(Difficulty)
  difficulty: Difficulty;

  @IsString()
  @IsNotEmpty()
  duration: string; // e.g. "7 weeks"

  @IsNumber()
  @Min(0)
  @Type(() => Number)
  price: number;

  //@IsArray()
  //@ValidateNested({ each: true })
  //@Type(() => CreateLessonDto)
  //lessons: CreateLessonDto[];
}
