"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  ArrowLeft, 
  Target, 
  Calendar, 
  User, 
  CheckCircle2, 
  Circle, 
  Plus, 
  MoreVertical,
  MessageSquare,
  History
} from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Input from "@/components/ui/Input";

export default function GoalDetailPage({ params }) {
  const [goal, setGoal] = useState({
    id: params.id,
    title: "Launch v2.0 Platform",
    description: "Major architectural overhaul and UI refresh for the core collaboration platform.",
    owner: "Sarah Chen",
    dueDate: "2024-06-30",
    status: "In Progress",
    progress: 65,
  });

  const [milestones, setMilestones] = useState([
    { id: 1, title: "Database Migration", completed: true, subtasks: 4, completedSubtasks: 4 },
    { id: 2, title: "API Documentation", completed: true, subtasks: 2, completedSubtasks: 2 },
    { id: 3, title: "Frontend Component Library", completed: false, subtasks: 12, completedSubtasks: 8 },
    { id: 4, title: "Beta Testing", completed: false, subtasks: 5, completedSubtasks: 0 },
  ]);

  const [activities, setActivities] = useState([
    { id: 1, user: "Sarah Chen", action: "completed", target: "Database Migration", time: "2 hours ago" },
    { id: 2, user: "James Wilson", action: "updated", target: "Frontend progress to 65%", time: "5 hours ago" },
    { id: 3, user: "Elena Kostic", action: "added a comment", target: "Looks great, let's proceed with API testing", time: "1 day ago" },
  ]);

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <Link href="/dashboard/goals" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-4">
        <ArrowLeft size={16} />
        Back to Goals
      </Link>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Details & Milestones */}
        <div className="flex-1 space-y-8">
          <section className="space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">{goal.title}</h1>
                <p className="text-muted-foreground mt-2">{goal.description}</p>
              </div>
              <Button variant="outline" size="icon">
                <MoreVertical size={18} />
              </Button>
            </div>

            <div className="flex flex-wrap gap-6 p-4 rounded-xl glass border-primary/20">
              <div className="flex items-center gap-2 text-sm">
                <User size={16} className="text-primary" />
                <span className="font-medium">{goal.owner}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={16} className="text-primary" />
                <span className="font-medium">Due {goal.dueDate}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Target size={16} className="text-primary" />
                <span className="font-medium">{goal.status}</span>
              </div>
            </div>
          </section>

          {/* Progress Section */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-lg">Overall Progress</CardTitle>
              <span className="text-2xl font-bold">{goal.progress}%</span>
            </CardHeader>
            <CardContent>
              <div className="w-full h-4 bg-accent rounded-full overflow-hidden mb-2">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${goal.progress}%` }}
                  className="h-full bg-primary shadow-[0_0_20px_rgba(59,130,246,0.5)]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Milestones Section */}
          <section className="space-y-4">
            <div className="flex justify-between items-center px-2">
              <h3 className="text-lg font-semibold">Milestones</h3>
              <Button size="sm" variant="ghost">
                <Plus size={16} className="mr-2" />
                Add Milestone
              </Button>
            </div>
            
            <div className="space-y-3">
              {milestones.map((ms) => (
                <Card key={ms.id} className={ms.completed ? "bg-primary/5 border-primary/20" : ""}>
                  <CardContent className="p-4 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 flex-1">
                      {ms.completed ? (
                        <CheckCircle2 className="text-primary" size={24} />
                      ) : (
                        <Circle className="text-muted-foreground" size={24} />
                      )}
                      <div>
                        <h4 className={`font-semibold ${ms.completed ? "line-through text-muted-foreground" : ""}`}>
                          {ms.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <div className="w-24 h-1 bg-accent rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-primary" 
                              style={{ width: `${(ms.completedSubtasks / ms.subtasks) * 100}%` }} 
                            />
                          </div>
                          <span className="text-[10px] text-muted-foreground">
                            {ms.completedSubtasks}/{ms.subtasks} tasks
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        </div>

        {/* Right Column: Activity Feed */}
        <aside className="w-full lg:w-80 space-y-6">
          <Card className="h-full">
            <CardHeader className="border-b">
              <CardTitle className="text-lg flex items-center gap-2">
                <History size={18} />
                Activity Feed
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-8 relative">
                {/* Vertical Line */}
                <div className="absolute left-[15px] top-2 bottom-2 w-px bg-border" />
                
                {activities.map((act) => (
                  <div key={act.id} className="relative flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-background border-2 border-primary z-10 flex items-center justify-center shrink-0">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm">
                        <span className="font-bold">{act.user}</span> {act.action}{" "}
                        <span className="text-primary font-medium">{act.target}</span>
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-1">{act.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t space-y-4">
                <div className="flex gap-2">
                  <Input placeholder="Add a comment..." className="text-xs h-8" />
                  <Button size="sm">Post</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </div>
  );
}
