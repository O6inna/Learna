<TabsContent value="create" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Create New Course</CardTitle>
              <CardDescription>Add a new course to your teaching portfolio</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateCourse} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="title">Course Title</Label>
                    <Input
                      id="title"
                      placeholder="Enter course title"
                      value={newCourse.title}
                      onChange={(e) => setNewCourse({ ...newCourse, title: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="category">Category</Label>
                    <Input
                      id="category"
                      placeholder="e.g., Programming, Design, Business"
                      value={newCourse.category}
                      onChange={(e) => setNewCourse({ ...newCourse, category: e.target.value })}
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="description">Description</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe what students will learn in this course"
                    value={newCourse.description}
                    onChange={(e) => setNewCourse({ ...newCourse, description: e.target.value })}
                    required
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="difficulty">Difficulty</Label>
                    <Select
                      value={newCourse.difficulty}
                      onValueChange={(value) => 
                        setNewCourse({ ...newCourse, difficulty: value as 'beginner' | 'intermediate' | 'advanced' })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="duration">Duration</Label>
                    <Input
                      id="duration"
                      placeholder="e.g., 6 weeks"
                      value={newCourse.duration}
                      onChange={(e) => setNewCourse({ ...newCourse, duration: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="price">Price ($)</Label>
                    <Input
                      id="price"
                      type="number"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      value={newCourse.price || ''}
                      onChange={(e) => setNewCourse({ ...newCourse, price: parseFloat(e.target.value) || 0 })}
                      required
                    />
                  </div>
                </div>
                
                {/* Lessons Section */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-lg font-semibold">Course Lessons</Label>
                      <p className="text-sm text-muted-foreground">Add lessons to your course</p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={addLesson}
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Lesson
                    </Button>
                  </div>
                  
                  {newCourse.lessons && newCourse.lessons.length === 0 && (
                    <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                      <BookOpen className="h-12 w-12 mx-auto text-gray-400 mb-4" />
                      <p className="text-gray-500 mb-4">No lessons added yet</p>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={addLesson}
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Your First Lesson
                      </Button>
                    </div>
                  )}
                  
                  {newCourse.lessons && newCourse.lessons.map((lesson, index) => (
                    <Card key={index} className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-sm text-muted-foreground">
                          Lesson {index + 1}
                        </h4>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLesson(index)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      
                      <div className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor={`lesson-title-${index}`}>Lesson Title</Label>
                            <Input
                              id={`lesson-title-${index}`}
                              placeholder="Enter lesson title"
                              value={lesson.title}
                              onChange={(e) => updateLesson(index, 'title', e.target.value)}
                              required
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor={`lesson-duration-${index}`}>Duration (minutes)</Label>
                            <Input
                              id={`lesson-duration-${index}`}
                              type="number"
                              min="1"
                              placeholder="e.g., 15"
                              value={lesson.duration || ''}
                              onChange={(e) => updateLesson(index, 'duration', parseInt(e.target.value) || 0)}
                              required
                            />
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`lesson-description-${index}`}>Lesson Description</Label>
                          <Textarea
                            id={`lesson-description-${index}`}
                            placeholder="Describe what students will learn in this lesson"
                            value={lesson.description}
                            onChange={(e) => updateLesson(index, 'description', e.target.value)}
                            rows={2}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`lesson-video-${index}`}>Lesson Video</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              id={`lesson-video-${index}`}
                              type="file"
                              accept="video/*"
                              onChange={(e) => handleVideoUpload(index, e.target.files?.[0])}
                              className="file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                              required
                            />
                            {lesson.videoFile && (
                              <div className="flex items-center text-sm text-green-600">
                                <CheckCircle className="h-4 w-4 mr-1" />
                                {lesson.videoFile.name}
                              </div>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground">
                            Supported formats: MP4, MOV, AVI. Max size: 500MB
                          </p>
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  {newCourse.lessons && newCourse.lessons.length > 0 && (
                    <div className="flex justify-center">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={addLesson}
                        className="w-full max-w-md"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Add Another Lesson
                      </Button>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 p-4 bg-blue-50 rounded-lg">
                  <Info className="h-5 w-5 text-blue-600" />
                  <div className="text-sm text-blue-700">
                    <p className="font-semibold">Course Creation Process:</p>
                    <p>After submitting, your videos will be processed and optimized. You'll be notified when your course is ready to publish.</p>
                  </div>
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={!newCourse.lessons || newCourse.lessons.length === 0}
                >
                  {newCourse.lessons && newCourse.lessons.length > 0 
                    ? `Create Course with ${newCourse.lessons.length} Lesson${newCourse.lessons.length !== 1 ? 's' : ''}`
                    : 'Add at least one lesson to create course'
                  }
                </Button>
                </form>
            </CardContent>
          </Card>
        </TabsContent>
        