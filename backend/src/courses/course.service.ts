import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Course } from './course.model';
import { CloudinaryService } from '../cloudinary/cloudinary.service';

@Injectable()
export class CoursesService {
  constructor(
    @InjectModel(Course.name) private courseModel: Model<Course>,
    private cloudinaryService: CloudinaryService
  ) {}

  async createCourse(
    courseData: any,
    creator: any
    //files: Express.Multer.File[],
  ) {
    //const { lessons, ...courseWithoutLessons } = courseData
    //const lessonsMetadata = courseData.lessons
    //const lessonsMetadata = JSON.parse(lessons)

    //const videosFromCloudy = await Promise.all(
    //files.map(async (file) => {
    //return this.cloudinaryService.uploadVideo(file.path);
    // })
    // );
    // if(!videosFromCloudy){
    // return "no videos from cloudinary"
    //}

    //const finallessons = lessons.map((lesson, index) => ({
    //  ...lesson,
    //videoUrl: videosFromCloudy[index],
    // }));

    //const newCourse = await this.courseModel.create({...courseWithoutLessons,lessons:finallessons, creator:creator._id})
    //return newCourse
    const createdCourse = await this.courseModel.create({
      ...courseData,
      creator: creator._id
    });
    return createdCourse;
  }
}
