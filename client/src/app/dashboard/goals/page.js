"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Target, Calendar, User as UserIcon, ArrowRight, CheckCircle2, Circle } from "lucide-react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";

export default function GoalsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [goals, setGoals] = useState([
    {
      id: 1,
      title: "Launch v2.0 Platform",
      owner: "Sarah Chen",
      dueDate: "2024-06-30",
      status: "In Progress",
      progress: 65,
      milestones: 8,
      completedMilestones: 5
    },
    {
      id: 2,
      title: "Market Expansion - Q3",
      owner: "Alex Rivera",
      dueDate: "2024-09-15",
      status: "Planning",
      progress: 15,
      milestones: 4,
      completedMilestones: 1
    }
  ]);

  const [newGoal, setNewGoal] = useState({ title: "", owner: "You", dueDate: "" });

  const handleCreateGoal = (e) => {
    e.preventDefault();
    const goal = {
      ...newGoal,
      id: Date.now(),
      status: "Planning",
      progress: 0,
      milestones: 0,
      completedMilestones: 0
    };
    setGoals([goal, ...goals]);
    setIsModalOpen(false);
    setNewGoal({ title: "", owner: "You", dueDate: "" });
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Shared Goals</h2>
          <p className="text-muted-foreground text-sm">Track and manage team objectives.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={18} className="mr-2" />
          Create Goal
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {goals.map((goal) => (
            <motion.div
              key={goal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
            >
              <Link href={`/dashboard/goals/${goal.id}`}>
                <Card className="hover:border-primary/50 transition-all group cursor-pointer h-full">
                  <CardContent className="pt-6 h-full flex flex-col">
                    <div className="flex justify-between items-start mb-4">
                      <div className="p-2 bg-primary/10 rounded-lg text-primary">
                        <Target size={20} />
                      </div>
                      <span className={`text-[10px] uppercase font-bold px-2 py-1 rounded-full ${
                        goal.status === "In Progress" ? "bg-blue-500/10 text-blue-500" : "bg-yellow-500/10 text-yellow-500"
                      }`}>
                        {goal.status}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{goal.title}</h3>
                    
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <UserIcon size={14} />
                        <span>{goal.owner}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar size={14} />
                        <span>Due {goal.dueDate}</span>
                      </div>
                    </div>

                    <div className="mt-6 space-y-2">
                      <div className="flex justify-between text-xs font-medium">
                        <span>Progress</span>
                        <span>{goal.progress}%</span>
                      </div>
                      <div className="w-full h-2 bg-accent rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${goal.progress}%` }}
                          className="h-full bg-primary"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground text-right italic">
                        {goal.completedMilestones} of {goal.milestones} milestones completed
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Goal">
        <form onSubmit={handleCreateGoal} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Goal Title</label>
            <Input 
              placeholder="e.g. 2024 Product Roadmap" 
              value={newGoal.title}
              onChange={(e) => setNewGoal({ ...newGoal, title: e.target.value })}
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Due Date</label>
            <Input 
              type="date"
              value={newGoal.dueDate}
              onChange={(e) => setNewGoal({ ...newGoal, dueDate: e.target.value })}
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Goal</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
