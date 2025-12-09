import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Clock, 
  Users, 
  Star, 
  Play, 
  CheckCircle, 
  Lock,
  ArrowLeft,
  Calendar,
  Award
} from 'lucide-react';
import { toast } from 'sonner';
import type  { Course,  } from '@/types';

// Mock course data with lessons
const mockCourse: Course = {
  id: '1',
  title: 'React Fundamentals',
  description: 'Learn the basics of React including components, state, props, and modern React patterns. This comprehensive course will take you from beginner to confident React developer.',
  category: 'Frontend',
  difficulty: 'beginner',
  duration: '8 hours',
  price: 49.99,
  instructor: 'John Smith',
  thumbnailUrl: '/api/placeholder/800/400',
  enrolledStudents: 1250,
  lessons: [
    {
      id: '1',
      title: 'Introduction to React',
      description: 'Learn what React is and why it\'s popular',
      duration: '15 min',
      content: 'Introduction content...',
      order: 1,
    },
    {
      id: '2',
      title: 'Setting up Development Environment',
      description: 'Install Node.js, npm, and create your first React app',
      duration: '20 min',
      content: 'Setup content...',
      order: 2,
    },
    {
      id: '3',
      title: 'Understanding Components',
      description: 'Learn about functional and class components',
      duration: '30 min',
      content: 'Components content...',
      order: 3,
    },
    {
      id: '4',
      title: 'Props and State',
      description: 'Master props and state management in React',
      duration: '45 min',
      content: 'Props and state content...',
      order: 4,
    },
    {
      id: '5',
      title: 'Event Handling',
      description: 'Handle user interactions in React applications',
      duration: '25 min',
      content: 'Event handling content...',
      order: 5,
    },
    {
      id: '6',
      title: 'Conditional Rendering',
      description: 'Learn different ways to conditionally render content',
      duration: '20 min',
      content: 'Conditional rendering content...',
      order: 6,
    },
  ],
};

// Mock enrollment status
const isEnrolled = false;

export const CourseDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [isEnrolling, setIsEnrolling] = useState(false);

  // In a real app, you'd fetch the course data based on the ID
  const course = mockCourse;

  const handleEnroll = async () => {
    if (!user) {
      toast.error('Please login to enroll in courses');
      return;
    }

    if (user.subscriptionStatus !== 'active') {
      toast.error('Active subscription required to enroll in courses');
      return;
    }

    setIsEnrolling(true);

    try {
      // Mock API call - replace with your actual enrollment API
      const response = await fetch('/api/courses/enroll', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.id,
          userId: user.id,
        }),
      });

      if (!response.ok) throw new Error('Enrollment failed');

      toast.success('Successfully enrolled in the course!');
    } catch (error) {
      toast.error('Failed to enroll. Please try again.');
      throw error
    } finally {
      setIsEnrolling(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner':
        return 'bg-green-100 text-green-800';
      case 'intermediate':
        return 'bg-yellow-100 text-yellow-800';
      case 'advanced':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Course not found</h2>
          <Link to="/courses">
            <Button>Browse Courses</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        {/* Back button */}
        <Link to="/courses" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Course Header */}
            <Card>
              <CardContent className="p-6">
                <div className="aspect-video bg-muted rounded-lg mb-6"></div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">{course.category}</Badge>
                  <Badge className={getDifficultyColor(course.difficulty)}>
                    {course.difficulty}
                  </Badge>
                </div>

                <h1 className="text-3xl font-bold mb-4">{course.title}</h1>
                <p className="text-muted-foreground text-lg mb-6">{course.description}</p>

                <div className="flex flex-wrap gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {course.enrolledStudents.toLocaleString()} students
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    4.8 (324 reviews)
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    Last updated: Dec 2023
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Content Tabs */}
            <Tabs defaultValue="curriculum" className="space-y-4">
              <TabsList>
                <TabsTrigger value="curriculum">Curriculum</TabsTrigger>
                <TabsTrigger value="instructor">Instructor</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="curriculum">
                <Card>
                  <CardHeader>
                    <CardTitle>Course Curriculum</CardTitle>
                    <CardDescription>
                      {course.lessons.length} lessons • {course.duration} total content
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {course.lessons.map((lesson, index) => (
                        <div key={lesson.id} className="flex items-center justify-between p-3 border rounded-lg">
                          <div className="flex items-center gap-3">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-muted text-sm font-medium">
                              {index + 1}
                            </div>
                            <div>
                              <h4 className="font-medium">{lesson.title}</h4>
                              <p className="text-sm text-muted-foreground">{lesson.description}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm text-muted-foreground">{lesson.duration}</span>
                            {isEnrolled ? (
                              <Button size="sm" variant="ghost">
                                <Play className="h-4 w-4" />
                              </Button>
                            ) : (
                              <Lock className="h-4 w-4 text-muted-foreground" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="instructor">
                <Card>
                  <CardHeader>
                    <CardTitle>Meet Your Instructor</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-muted rounded-full"></div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold">{course.instructor}</h3>
                        <p className="text-muted-foreground mb-4">Senior React Developer</p>
                        <p className="text-sm">
                          John has been working with React for over 5 years and has taught thousands of developers 
                          through his courses and workshops. He currently works as a Senior Frontend Developer at a 
                          Fortune 500 company and contributes to open-source React projects.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews">
                <Card>
                  <CardHeader>
                    <CardTitle>Student Reviews</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {/* Mock reviews */}
                      {[
                        { name: 'Alice Johnson', rating: 5, comment: 'Excellent course! Very clear explanations.' },
                        { name: 'Bob Smith', rating: 5, comment: 'Great for beginners. Highly recommended.' },
                        { name: 'Carol Brown', rating: 4, comment: 'Good content, could use more examples.' },
                      ].map((review, index) => (
                        <div key={index} className="border-b pb-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-8 h-8 bg-muted rounded-full"></div>
                            <div>
                              <p className="font-medium">{review.name}</p>
                              <div className="flex items-center gap-1">
                                {Array.from({ length: review.rating }, (_, i) => (
                                  <Star key={i} className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                                ))}
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-muted-foreground">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Enrollment Card */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold mb-2">${course.price}</div>
                  <div className="text-sm text-muted-foreground">One-time payment</div>
                </div>

                {isEnrolled ? (
                  <div className="space-y-4">
                    <Button className="w-full" size="lg">
                      <Play className="h-4 w-4 mr-2" />
                      Continue Learning
                    </Button>
                    <div className="text-center">
                      <div className="flex items-center justify-center gap-1 text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span className="text-sm">Enrolled</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <Button 
                      className="w-full" 
                      size="lg"
                      onClick={handleEnroll}
                      disabled={isEnrolling || !user || user.subscriptionStatus !== 'active'}
                    >
                      {isEnrolling ? 'Enrolling...' : 'Enroll Now'}
                    </Button>
                    
                    {!user && (
                      <p className="text-sm text-center text-muted-foreground">
                        <Link to="/login" className="text-primary hover:underline">
                          Login
                        </Link>{' '}
                        to enroll in this course
                      </p>
                    )}
                    
                    {user && user.subscriptionStatus !== 'active' && (
                      <p className="text-sm text-center text-muted-foreground">
                        <Link to="/subscription" className="text-primary hover:underline">
                          Active subscription
                        </Link>{' '}
                        required to enroll
                      </p>
                    )}
                  </div>
                )}

                <Separator className="my-4" />

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Full lifetime access</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span>Access on mobile and TV</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-green-600" />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Course Info */}
            <Card>
              <CardHeader>
                <CardTitle>Course Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Level</span>
                  <span className="capitalize">{course.difficulty}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Lessons</span>
                  <span>{course.lessons.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Category</span>
                  <span>{course.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Language</span>
                  <span>English</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};