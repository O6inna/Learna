import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type LessonDocument = Lesson & Document;

@Schema({ timestamps: true })
export class Lesson {
  @Prop({ required: true })
  title: string;

  @Prop()
  description: string;

  @Prop({ required: true })
  videoUrl: string;

  @Prop({ required: true })
  duration: number; // Duration in seconds or minutes

  @Prop({ default: 0 })
  order: number; // IMPORTANT: For lesson sequencing

  @Prop({ type: Types.ObjectId, ref: 'Course', required: true, index: true })
  courseId: Types.ObjectId; // INDEXED for optimal querying
}

export const LessonSchema = SchemaFactory.createForClass(Lesson);

// Create compound index for efficient queries
LessonSchema.index({ courseId: 1, order: 1 });