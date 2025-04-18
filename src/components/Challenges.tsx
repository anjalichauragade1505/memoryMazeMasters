
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Trophy, Calendar, Users, Clock, Award } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Challenge {
  id: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  participants: number;
  duration: string;
  points: number;
  progress?: number;
  tasks?: { id: string; label: string; completed: boolean }[];
  joined?: boolean;
}

const Challenges = () => {
  const { toast } = useToast();
  const [challenges, setChallenges] = useState<Challenge[]>([
    {
      id: 1,
      title: "No Single-Use Plastics",
      description: "Avoid all single-use plastics for one week.",
      difficulty: "Medium",
      participants: 345,
      duration: "7 days",
      points: 150,
      joined: true,
      progress: 57,
      tasks: [
        { id: "task1-1", label: "Use reusable water bottle", completed: true },
        { id: "task1-2", label: "Bring your own shopping bags", completed: true },
        { id: "task1-3", label: "Skip plastic straws", completed: true },
        { id: "task1-4", label: "Use plastic-free food storage", completed: false },
        { id: "task1-5", label: "Avoid takeout containers", completed: false },
      ]
    },
    {
      id: 2,
      title: "Local Food Challenge",
      description: "Source all your food from within 100 miles for 5 days.",
      difficulty: "Hard",
      participants: 129,
      duration: "5 days",
      points: 200,
    },
    {
      id: 3,
      title: "Zero-Waste Bathroom",
      description: "Convert your bathroom to zero-waste products.",
      difficulty: "Medium",
      participants: 276,
      duration: "30 days",
      points: 300,
    },
    {
      id: 4,
      title: "Car-Free Days",
      description: "Go without using a car for 3 days.",
      difficulty: "Easy",
      participants: 512,
      duration: "3 days",
      points: 100,
    },
    {
      id: 5,
      title: "Energy Saver",
      description: "Reduce your electricity usage by 20% for a week.",
      difficulty: "Medium",
      participants: 198,
      duration: "7 days",
      points: 150,
    },
    {
      id: 6,
      title: "Meatless Month",
      description: "Adopt a vegetarian diet for one month.",
      difficulty: "Hard",
      participants: 87,
      duration: "30 days",
      points: 350,
    }
  ]);
  
  const joinChallenge = (id: number) => {
    setChallenges(challenges.map(challenge => 
      challenge.id === id ? { ...challenge, joined: true, progress: 0, tasks: [] } : challenge
    ));
    
    toast({
      title: "Challenge Joined!",
      description: "You've successfully joined the challenge. Track your progress on the dashboard.",
    });
  };
  
  const updateTaskStatus = (challengeId: number, taskId: string, checked: boolean) => {
    setChallenges(challenges.map(challenge => {
      if (challenge.id === challengeId && challenge.tasks) {
        const updatedTasks = challenge.tasks.map(task => 
          task.id === taskId ? { ...task, completed: checked } : task
        );
        
        // Calculate new progress
        const completedTasks = updatedTasks.filter(t => t.completed).length;
        const totalTasks = updatedTasks.length;
        const newProgress = Math.round((completedTasks / totalTasks) * 100);
        
        return { ...challenge, tasks: updatedTasks, progress: newProgress };
      }
      return challenge;
    }));
  };
  
  // Separate active and available challenges
  const activeChallenge = challenges.find(c => c.joined);
  const availableChallenges = challenges.filter(c => !c.joined);
  
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Sustainability Challenges</h2>
      <p className="text-muted-foreground">
        Join community challenges to reduce your environmental impact and earn rewards.
      </p>
      
      {activeChallenge && (
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 flex items-center">
            <Trophy className="mr-2 h-5 w-5 text-yellow-500" />
            Your Active Challenge
          </h3>
          
          <Card className="border-green-200 shadow-md bg-green-50">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{activeChallenge.title}</CardTitle>
                  <CardDescription>{activeChallenge.description}</CardDescription>
                </div>
                <Badge className={
                  activeChallenge.difficulty === 'Easy' ? "bg-green-100 text-green-800" :
                  activeChallenge.difficulty === 'Medium' ? "bg-yellow-100 text-yellow-800" :
                  "bg-red-100 text-red-800"
                }>
                  {activeChallenge.difficulty}
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4 text-slate-500" />
                  <span>{activeChallenge.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4 text-slate-500" />
                  <span>{activeChallenge.participants} participants</span>
                </div>
                <div className="flex items-center">
                  <Award className="mr-1 h-4 w-4 text-purple-500" />
                  <span>{activeChallenge.points} points</span>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress</span>
                  <span>{activeChallenge.progress}%</span>
                </div>
                <Progress value={activeChallenge.progress} className="h-2" />
              </div>
              
              {activeChallenge.tasks && (
                <div className="space-y-2 pt-2">
                  <h4 className="font-medium">Challenge Tasks:</h4>
                  {activeChallenge.tasks.map(task => (
                    <div key={task.id} className="flex items-start space-x-2">
                      <Checkbox 
                        id={task.id} 
                        checked={task.completed}
                        onCheckedChange={(checked) => 
                          updateTaskStatus(activeChallenge.id, task.id, checked as boolean)
                        }
                      />
                      <label 
                        htmlFor={task.id}
                        className={`text-sm ${task.completed ? "line-through text-muted-foreground" : ""}`}
                      >
                        {task.label}
                      </label>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      )}
      
      <h3 className="text-xl font-semibold mb-4 flex items-center">
        <Calendar className="mr-2 h-5 w-5 text-blue-500" />
        Available Challenges
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {availableChallenges.map(challenge => (
          <Card key={challenge.id} className="hover:shadow-md transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{challenge.title}</CardTitle>
                <Badge className={
                  challenge.difficulty === 'Easy' ? "bg-green-100 text-green-800" :
                  challenge.difficulty === 'Medium' ? "bg-yellow-100 text-yellow-800" :
                  "bg-red-100 text-red-800"
                }>
                  {challenge.difficulty}
                </Badge>
              </div>
              <CardDescription>{challenge.description}</CardDescription>
            </CardHeader>
            
            <CardContent>
              <div className="flex justify-between text-sm text-muted-foreground">
                <div className="flex items-center">
                  <Clock className="mr-1 h-4 w-4" />
                  <span>{challenge.duration}</span>
                </div>
                <div className="flex items-center">
                  <Users className="mr-1 h-4 w-4" />
                  <span>{challenge.participants} joined</span>
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="flex justify-between items-center">
              <div className="flex items-center">
                <Award className="mr-1 h-4 w-4 text-purple-500" />
                <span className="font-medium">{challenge.points} points</span>
              </div>
              <Button 
                onClick={() => joinChallenge(challenge.id)}
                size="sm"
              >
                Join Challenge
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Challenges;
