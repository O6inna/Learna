import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Plus, Upload } from 'lucide-react';

interface LessonForm {
  title: string;
  description: string;
  duration: number;
  video: File | null;
}

export default function AddLessonsPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const navigate = useNavigate();

  const [lessons, setLessons] = useState<LessonForm[]>([
    { title: '', description: '', duration: 0, video: null }
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addLessonForm = () => {
    setLessons([...lessons, { title: '', description: '', duration: 0, video: null }]);
  };

  const removeLessonForm = (index: number) => {
    if (lessons.length > 1) {
      setLessons(lessons.filter((_, i) => i !== index));
    }
  };

  const updateLesson = (index: number, field: keyof LessonForm, value: any) => {
    const updatedLessons = [...lessons];
    updatedLessons[index] = { ...updatedLessons[index], [field]: value };
    setLessons(updatedLessons);
  };

  const handleVideoChange = (index: number, file: File | null) => {
    updateLesson(index, 'video', file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!courseId) {
      toast.error('Course ID not found');
      return;
    }

    // Validate all lessons
    const validLessons = lessons.filter(lesson =>
      lesson.title.trim() && lesson.description.trim() && lesson.duration > 0 && lesson.video
    );

    if (validLessons.length === 0) {
      toast.error('Please fill in all fields for at least one lesson');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit each lesson
      for (const lesson of validLessons) {
        const formData = new FormData();
        formData.append('title', lesson.title);
        formData.append('description', lesson.description);
        formData.append('duration', lesson.duration.toString());
        if (lesson.video) {
          formData.append('video', lesson.video);
        }

        const response = await fetch(`/api/courses/${courseId}/lessons`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          },
          body: formData,
        });

        if (!response.ok) {
          throw new Error(`Failed to create lesson: ${lesson.title}`);
        }
      }

      toast.success(`Successfully created ${validLessons.length} lesson${validLessons.length > 1 ? 's' : ''}!`);
      navigate('/teacherDashboard'); // Redirect back to teacher dashboard

    } catch (error) {
      console.error('Error creating lessons:', error);
      toast.error('Failed to create lessons. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="mb-6">
        <Button
          variant="ghost"
          onClick={() => navigate('/teacher')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Dashboard
        </Button>

        <h1 className="text-3xl font-bold text-foreground">Add Lessons</h1>
        <p className="text-muted-foreground mt-2">
          Add lessons to your course
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {lessons.map((lesson, index) => (
          <Card key={index}>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Lesson {index + 1}</CardTitle>
                  <CardDescription>Fill in the lesson details</CardDescription>
                </div>
                {lessons.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => removeLessonForm(index)}
                  >
                    Remove
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor={`title-${index}`}>Lesson Title</Label>
                  <Input
                    id={`title-${index}`}
                    placeholder="Enter lesson title"
                    value={lesson.title}
                    onChange={(e) => updateLesson(index, 'title', e.target.value)}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`duration-${index}`}>Duration (minutes)</Label>
                  <Input
                    id={`duration-${index}`}
                    type="number"
                    min="1"
                    placeholder="e.g., 30"
                    value={lesson.duration || ''}
                    onChange={(e) => updateLesson(index, 'duration', parseInt(e.target.value) || 0)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`description-${index}`}>Description</Label>
                <Textarea
                  id={`description-${index}`}
                  placeholder="Describe what students will learn in this lesson"
                  value={lesson.description}
                  onChange={(e) => updateLesson(index, 'description', e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor={`video-${index}`}>Video File</Label>
                <div className="flex items-center space-x-2">
                  <Input
                    id={`video-${index}`}
                    type="file"
                    accept="video/*"
                    onChange={(e) => handleVideoChange(index, e.target.files?.[0] || null)}
                    required
                    className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/80"
                  />

                </div>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex flex-col sm:flex-row gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={addLessonForm}
            className="flex items-center gap-2"
          >
            <Plus className="h-4 w-4" />
            Add Another Lesson
          </Button>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex items-center gap-2"
          >
            <Upload className="h-4 w-4" />
            {isSubmitting ? 'Creating Lessons...' : 'Create All Lessons'}
          </Button>
        </div>
      </form>
    </div>
  );
}