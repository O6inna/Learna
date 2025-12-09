import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { MulterModule } from '@nestjs/platform-express';
import { PassportModule } from '@nestjs/passport';
import * as multer from 'multer';

import { Course, CourseSchema } from './course.model';
import { CoursesController } from './course.controller';
import { CoursesService } from './course.service';
import { LessonsModule } from '../lessons/lessons.module';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt' }), // auth
    MongooseModule.forFeature([{ name: Course.name, schema: CourseSchema }]),
    MulterModule.register({
      storage: multer.diskStorage({
        destination: './uploads', // 👈 create this folder
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          cb(null, `${uniqueSuffix}-${file.originalname}`);
        }
      })
    }),
    CloudinaryModule,
    LessonsModule
  ],
  controllers: [CoursesController],
  providers: [CoursesService]
})
export class CoursesModule {}
