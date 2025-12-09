export interface User {
    id: string;
    email: string;
    firstname: string;
    lastname: string;
    password?:string
    
    role?: 'user' | 'admin'| 'teacher';
    
    subscriptionStatus?: 'active' | 'cancelled' | 'expired';
    currentSubscription?: 'free' | 'monthly'| 'yearly';
    subscriptionExpiresAt?: Date;
    //subscriptionType?: 'monthly' | 'yearly';
    //subscriptionEndDate?: string;
  }
  export interface AuthResponse {
    token: string;
    user: User;
  }
  
  export interface Course {
    id?: string;
    title: string;
    description: string;
    category: string;
    difficulty: 'beginner' | 'intermediate' | 'advanced';
    duration: string;
    price: number;
    instructor?: string;
    thumbnailUrl?: string;
    lessons: Lesson[];
    enrolledStudents?: number;
  }
  export interface Lesson{
    title:string
    description:string
    duration:number
    videofile?:File
  }
  //export interface Lessons {
    //id: string;
    //title: string;
    //description: string;
    //duration: string;
    //videoUrl?: string;
    //content: string;
    //order: number;
  //}
  
  export interface WalletTransaction {
    id: string;
    type: 'credit' | 'debit';
    amount: number;
    description: string;
    date: string;
    status: 'completed' | 'pending' | 'failed';
  }
  
  export interface Subscription {
    id: string;
    type: 'monthly' | 'yearly';
    price: number;
    features: string[];
  }
  
  export interface Enrollment {
    id: string;
    userId: string;
    courseId: string;
    enrolledAt: string;
    progress: number;
    completed: boolean;
  }