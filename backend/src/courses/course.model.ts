import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type CourseDocument = Course & Document;

export enum Difficulty {
  BEGINNER = 'beginner',
  INTERMEDIATE = 'intermediate',
  ADVANCED = 'advanced'
}

@Schema({ timestamps: true })
export class Course {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop()
  category: string;

  @Prop({
    type: String,
    enum: Difficulty,
    default: Difficulty.BEGINNER,
    required: true
  })
  difficulty: Difficulty;

  @Prop({ required: true })
  duration: string; // Total course duration

  @Prop()
  creator: string;

  @Prop({ default: 'draft', enum: ['draft', 'published'] })
  status: string;

  @Prop()
  thumbnailUrl?: string; // Optional: course thumbnail/cover image
}

export const CourseSchema = SchemaFactory.createForClass(Course)