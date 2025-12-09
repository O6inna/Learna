import {
  Injectable,
  UnauthorizedException,
  ConflictException
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { User } from './user.model';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { CreateUserDto } from './authDtos/CreateUserDto';
//import { LoginDto } from './authDtos/LoginUser'
import { IUser } from './authDtos/IUser';
import { returnedUser } from './authDtos/returnedUser';
import { UserService } from './user.service';
//import { IPlainUser } from './authDtos/IPlainUser'
//import { MailService } from '../email/email.service'
import { IRegisterUser } from './authDtos/IRegisterUser';
import { JwtPayload } from './authDtos/IPayload';
@Injectable()
export class Authservice {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private jwtService: JwtService,
    private userService: UserService
    //private mailService: MailService
  ) {}

  async registeruser(createUserDto: IRegisterUser) {
  const existingUser = await this.userService.findOne(createUserDto);
  if (existingUser) {
    throw new ConflictException('Email already in use');
  }
  const { email, password, firstname, lastname, role } = createUserDto; // ← ADD role here
  const hashedPassword = await bcrypt.hash(password, 10);
  const createdUser = await this.userModel.create({
    email,
    firstname,
    lastname,
    password: hashedPassword,
    role: role || 'user' 
  });
  const token = await this.generateToken(createdUser);
  const id = createdUser._id;
  const user = { email, firstname, lastname, id, role: createdUser.role }; // ← Include role in response
  
  return { token, user };
}
  async generateToken(user: any): Promise<string> {
    const payload: JwtPayload = {
      sub: user._id,
      email: user.email
    };

    const token = await this.jwtService.signAsync(payload, {
      expiresIn: '1h' // optional: token validity
    });

    return  token;
  }

  async loginUser(loggedinuser: any) {
    const payload = { sub: loggedinuser._id, email: loggedinuser.email };
    const { _id, email, firstname, lastname, role } = loggedinuser;
    const id = _id;
    const user = { id, email, firstname, lastname, role };
    const token = await this.jwtService.signAsync(payload);
    return { token, user };
  }

  async validateUser(email: string, password: string) {
    const user = await this.userModel.findOne({ email });
    if (!user) return null;
    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) return null;
    return await this.userModel.findById(user._id).select('-password');
  }
}