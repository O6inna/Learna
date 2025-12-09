import { Injectable } from '@nestjs/common';
import {
  v2 as cloudinary,
  UploadApiResponse,
  UploadApiErrorResponse
} from 'cloudinary';
import { ConfigService } from '@nestjs/config';
@Injectable()
export class CloudinaryService {
  private configservice: ConfigService;
  constructor(configservice) {
    this.configservice = configservice;
    cloudinary.config({
      cloud_name: this.configservice.get('CLOUDINARY_CLOUD_NAME'),
      api_key: this.configservice.get('CLOUDINARY_API_KEY'),
      api_secret: this.configservice.get('CLOUDINARY_API_SECRET')
    });
  }
  async uploadVideo(filePath: string): Promise<string> {
    try {
      const result = await cloudinary.uploader.upload(filePath, {
        resource_type: 'video',
        folder: 'courses',
        quality: 'auto'
      });

      console.log('Upload successful:', result.secure_url);
      return result.secure_url; // Return just the URL
    } catch (error) {
      console.error('Upload failed:', error);
      throw new Error(`Video upload failed: ${error.message}`);
    }
  }
}
