import { Injectable } from '@nestjs/common';
import {
  v2 as cloudinary,
  UploadApiResponse,
  UploadApiErrorResponse
} from 'cloudinary';
import { ConfigService } from '@nestjs/config';
import * as multer from 'multer';
import * as path from 'path';

@Injectable()
export class CloudinaryService {
  constructor(private configservice: ConfigService) {
    cloudinary.config({
      cloud_name: this.configservice.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configservice.get('CLOUDINARY_API_KEY'),
      api_secret: this.configservice.get('CLOUDINARY_API_SECRET')
    });
  }
  async uploadVideo(filePath: string): Promise<string> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        resource_type: 'video', // ← CHANGED from 'image' to 'video'
        folder: 'course-videos', // Better folder name
        chunk_size: 6000000, // 6MB chunks for large files
      });

      console.log('Upload successful:', result.secure_url);
      return result.secure_url;
    } catch (error) {
      console.error('Upload failed:', error);
      throw new Error(`Video upload failed: ${error.message}`);
    }
  }
}

export const storage = multer.diskStorage({
  destination: './uploads',
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1E9)}${path.extname(file.originalname)}`;
    cb(null, uniqueName);
  }
});