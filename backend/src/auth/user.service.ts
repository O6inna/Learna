import { Model } from 'mongoose';
import {
  Injectable,
  UnauthorizedException,
  ConflictException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './user.model';
import { IUser } from './authDtos/IUser';
import { returnedUser } from './authDtos/returnedUser';
import { IRegisterUser } from './authDtos/IRegisterUser';
@Injectable()
export class UserService {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService
  ) {}
  async findOne(createUserDto: IRegisterUser): Promise<returnedUser | null> {
    const { email, password } = createUserDto;
    const existingUser = await this.userModel.findOne({ email }).lean();
    return existingUser;
  }
  async findOneByEmail(email: string): Promise<returnedUser | null> {
    const user = await this.userModel.findOne({ email }).lean();
    return user;
  }
  async findOneById(id: string) {
    const user = await this.userModel.findById(id).lean();
    return user;
  }
}
