import {
  Controller,
  Post,
  Body,
  HttpCode,
  HttpStatus,
  Request,
  UseGuards
} from '@nestjs/common';
import { Authservice } from './auth.service';
import { CreateUserDto } from './authDtos/CreateUserDto';
import { AuthGuard } from '@nestjs/passport';
@Controller('auth')
export class Authcontroller {
  constructor(private authService: Authservice) {}

  @Post('signup')
  async register(@Body() createUserDto: CreateUserDto) {
    return this.authService.registeruser(createUserDto);
  }
  
  @UseGuards(AuthGuard('local'))
  @Post('login')
  async login(@Request() req) {
    return this.authService.loginUser(req.user);
  }
}
