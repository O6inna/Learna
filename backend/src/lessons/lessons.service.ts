import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Lesson, LessonDocument } from './lessonmodel';
import { CreateLessonsDto } from './lessonsDto/lessonsdto';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class LessonsService {
  constructor(
    @InjectModel(Lesson.name) private lessonModel: Model<LessonDocument>,
    private cloudinaryService: CloudinaryService,
  ) {}
  async createLesson(
    courseId: string,
    createLessonDto: CreateLessonsDto,
    video: Express.Multer.File,
  ): Promise<Lesson> {
    try {
      // Upload video to Cloudinary
      const uploadResult = await this.cloudinaryService.uploadVideo(video.path);

      // Get the count of existing lessons for this course to set order
      const lessonCount = await this.lessonModel.countDocuments({
        courseId: new Types.ObjectId(courseId)
      });

      // Create lesson with Cloudinary URL
      const lessonData = {
        ...createLessonDto,
        courseId: new Types.ObjectId(courseId),
        videoUrl: uploadResult,
        order: lessonCount // Auto-increment based on existing lessons
      };

      const createdLesson = new this.lessonModel(lessonData);
      return await createdLesson.save();
    } catch (error) {
      throw new BadRequestException(
        'Failed to create lesson: ' + error.message
      );
    }
  }}
