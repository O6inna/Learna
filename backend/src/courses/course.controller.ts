import {
  Controller,
  Post,
  Body,
  Request,
  UseGuards,
  UseInterceptors,
  InternalServerErrorException,
  Param,
  UploadedFile,
  BadRequestException,
} from '@nestjs/common';
import type { Express } from 'express-serve-static-core';
import { CloudinaryService } from './cloudinary.service';
import { AuthGuard } from '@nestjs/passport';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { CurrentUser } from '../auth/authstrategies/decorators/currentuserdecorator';
import { CoursesService } from './course.service';
import { FilesInterceptor } from '@nestjs/platform-express';
import { CreateCourseDto } from './courseDto/createcourseDto';
import { storage } from '../cloudinary/cloudinary.service';
import { LessonsService } from '../lessons/lessons.service';
import { CreateLessonsDto } from '../lessons/lessonsDto/lessonsdto';
import { FileInterceptor } from '@nestjs/platform-express';
@Controller('courses')
export class CoursesController {
  constructor(
    private coursesService: CoursesService,
    private lessonsService: LessonsService,
  ) {}

  @Post('create')
  @UseGuards(AuthGuard('jwt'))
  // @UseInterceptors(FilesInterceptor('images', 20, { storage, limits: { fileSize: 500 * 1024 * 1024 } }))
  async register(
    @Body() course: CreateCourseDto,
    @CurrentUser() creator: any // Add proper typing
  ) {
    try {
      // return {message: course.lessons}
      // const lessonsmetadata = JSON.parse(course.lessons)
      // return {message: lessonsmetadata}
      // const dto: CreateCourseDto = { ...course, lessons: lessonsmetadata };
      // return {message: dto}

      if (!creator || !creator._id) {
        throw new Error('User not authenticated');
      }

      return await this.coursesService.createCourse(course, creator);
      // 68d3fa5e6ba693a3aea2c8ef
    } catch (error) {
      throw new InternalServerErrorException(error.message);
    }
  }

  @Post('/:courseId/lessons')
@UseGuards(AuthGuard('jwt'))
@UseInterceptors(
  FileInterceptor('video', {
    limits: {
      fileSize: 500 * 1024 * 1024, // 500MB limit
    },
    fileFilter: (req, file, callback) => {
      if (!file.mimetype.startsWith('video/')) {
        return callback(
          new BadRequestException('Only video files are allowed'),
          false,
        );
      }
      callback(null, true);
    }
  })
)
async addLesson(
  @Param('courseId') courseId: string,
  @Body() createLessonDto: CreateLessonsDto, // ← CHANGED THIS LINE
  @UploadedFile() file: Express.Multer.File,
) {
  if (!file) {
    throw new BadRequestException('Video file is required');
  }
  
  console.log('Raw DTO:', createLessonDto);
  console.log('Video file:', file);

  return await this.lessonsService.createLesson(courseId, createLessonDto, file);
    }}