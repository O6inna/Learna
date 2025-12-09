import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  firstname: string;

  @Prop({ required: true })
  lastname: string;

  @Prop({ required: true, unique: true, lowercase: true })
  email: string;

  @Prop({ required: true })
  password: string;

  @Prop({
    type: String,
    enum: ['user', 'admin', 'teacher'],
    default: 'user'
  })
  role: string;

  // Subscription fields (cached from Subscription collection)
  @Prop({
    type: String,
    enum: ['free', 'monthly', 'yearly'],
    default: 'free'
  })
  currentSubscription: string;

  @Prop({
    type: String,
    enum: ['active', 'expired', 'cancelled'],
    default: 'expired'
  })
  subscriptionStatus: string;

  @Prop({ type: Date })
  subscriptionExpiresAt: Date;
}

export const UserSchema = SchemaFactory.createForClass(User);
