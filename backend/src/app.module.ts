//import { Module } from '@nestjs/common';
//import { AppController } from './app.controller';
//import { AppService } from './app.service';

//@Module({
//imports: [],
//controllers: [AppController],
//providers: [AppService],
//})
//export class AppModule {}

import { Module } from '@nestjs/common';

import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { CoursesModule } from './courses/course.module';
import { LessonsModule } from './lessons/lessons.module';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    }),

    AuthModule,
    CoursesModule,
    LessonsModule,
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI')
      })
    })
  ]
})
export class AppModule {}
