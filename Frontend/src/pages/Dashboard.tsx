import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';
import { Wallet, BookOpen, Calendar } from 'lucide-react';

// Mock data - replace with actual API calls
const mockEnrolledCourses = [
  {
    id: '1',
    title: 'React Fundamentals',
    progress: 75,
    thumbnail: '/api/placeholder/300/200',
  },
  {
    id: '2', 
    title: 'TypeScript Mastery',
    progress: 45,
    thumbnail: '/api/placeholder/300/200',
  },
];

export const Dashboard = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto p-6">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Welcome back, {user.firstname}!
          </h1>
          <p className="text-muted-foreground">
            Continue your learning journey
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Wallet Balance</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {/*<div className="text-2xl font-bold">${user.walletBalance.toFixed(2)}</div>*/}
              <Link to="/wallet">
                <Button variant="link" className="p-0 h-auto text-sm">
                  Add funds
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Subscription</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="flex items-center space-x-2">
                <Badge variant={user.subscriptionStatus === 'active' ? 'default' : 'destructive'}>
                  {user.subscriptionStatus}
                </Badge>
                {user.currentSubscription && (
                  <span className="text-sm text-muted-foreground">
                    ({user.currentSubscription})
                  </span>
                )}
              </div>
              {user.subscriptionStatus !== 'active' && (
                <Link to="/subscription">
                  <Button variant="link" className="p-0 h-auto text-sm">
                    Subscribe now
                  </Button>
                </Link>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Courses</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockEnrolledCourses.length}</div>
              <Link to="/courses">
                <Button variant="link" className="p-0 h-auto text-sm">
                  Browse courses
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Enrolled Courses */}
        <Card>
          <CardHeader>
            <CardTitle>My Courses</CardTitle>
            <CardDescription>
              Continue learning from where you left off
            </CardDescription>
          </CardHeader>
          <CardContent>
            {mockEnrolledCourses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockEnrolledCourses.map((course) => (
                  <Card key={course.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="aspect-video bg-muted rounded-md mb-4"></div>
                      <h3 className="font-semibold mb-2">{course.title}</h3>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span>Progress</span>
                          <span>{course.progress}%</span>
                        </div>
                        <div className="w-full bg-secondary rounded-full h-2">
                          <div 
                            className="bg-primary h-2 rounded-full" 
                            style={{ width: `${course.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      <Button className="w-full mt-4" variant="outline">
                        Continue Learning
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BookOpen className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">No courses enrolled</h3>
                <p className="text-muted-foreground mb-4">
                  Start learning by enrolling in a course
                </p>
                <Link to="/courses">
                  <Button>Browse Courses</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};