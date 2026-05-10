"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, Reorder } from "framer-motion";
import { 
  Plus, 
  Check, 
  Trash2, 
  Clock, 
  AlertCircle, 
  LayoutGrid, 
  List as ListIcon,
  User as UserIcon,
  Calendar,
  MoreVertical,
  ChevronRight,
  Filter
} from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Modal from "@/components/ui/Modal";

const PRIORITIES = {
  High: "text-red-500 bg-red-500/10",
  Medium: "text-yellow-500 bg-yellow-500/10",
  Low: "text-blue-500 bg-blue-500/10",
};

const STATUSES = ["Todo", "In Progress", "Review", "Done"];

export default function TasksPage() {
  const [view, setView] = useState("kanban"); // 'kanban' or 'list'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tasks, setTasks] = useState([
    { id: 1, title: "Finalize brand guidelines", status: "Todo", priority: "High", assignee: "Sarah", dueDate: "2024-05-15" },
    { id: 2, title: "Fix header responsive issues", status: "In Progress", priority: "Medium", assignee: "Alex", dueDate: "2024-05-12" },
    { id: 3, title: "Review marketing copy", status: "Review", priority: "Low", assignee: "James", dueDate: "2024-05-20" },
    { id: 4, title: "Setup CI/CD pipeline", status: "Done", priority: "High", assignee: "David", dueDate: "2024-05-10" },
  ]);

  const [newTask, setNewTask] = useState({ title: "", priority: "Medium", assignee: "Sarah", status: "Todo", dueDate: "" });

  const handleCreateTask = (e) => {
    e.preventDefault();
    setTasks([...tasks, { ...newTask, id: Date.now() }]);
    setIsModalOpen(false);
    setNewTask({ title: "", priority: "Medium", assignee: "Sarah", status: "Todo", dueDate: "" });
  };

  const updateTaskStatus = (id, newStatus) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, status: newStatus } : t));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Action Items</h2>
          <p className="text-muted-foreground text-sm">Manage and track team tasks in real-time.</p>
        </div>
        
        <div className="flex items-center gap-3 bg-accent/30 p-1 rounded-xl">
          <button 
            onClick={() => setView("list")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "list" ? "bg-white dark:bg-zinc-800 shadow-sm" : "text-muted-foreground"}`}
          >
            <ListIcon size={16} />
            List
          </button>
          <button 
            onClick={() => setView("kanban")}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${view === "kanban" ? "bg-white dark:bg-zinc-800 shadow-sm" : "text-muted-foreground"}`}
          >
            <LayoutGrid size={16} />
            Kanban
          </button>
          <div className="w-px h-4 bg-border mx-1" />
          <Button size="sm" onClick={() => setIsModalOpen(true)}>
            <Plus size={16} className="mr-1" />
            New Task
          </Button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "list" ? (
          <motion.div 
            key="list"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-3"
          >
            {tasks.map((task) => (
              <Card key={task.id} className="hover:border-primary/30 transition-colors group">
                <div className="p-4 flex items-center gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3">
                      <h4 className="font-semibold text-sm truncate">{task.title}</h4>
                      <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${PRIORITIES[task.priority]}`}>
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <UserIcon size={12} />
                        {task.assignee}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar size={12} />
                        {task.dueDate}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <div className="w-2 h-2 rounded-full bg-primary" />
                        {task.status}
                      </div>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => deleteTask(task.id)}>
                    <Trash2 size={16} className="text-muted-foreground group-hover:text-destructive transition-colors" />
                  </Button>
                </div>
              </Card>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            key="kanban"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start"
          >
            {STATUSES.map((status) => (
              <div key={status} className="space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                    {status}
                    <span className="bg-accent px-1.5 py-0.5 rounded text-[10px]">{tasks.filter(t => t.status === status).length}</span>
                  </h3>
                </div>
                
                <div className="space-y-3 min-h-[500px] p-2 rounded-2xl bg-accent/20 border border-dashed border-border/50">
                  {tasks.filter(t => t.status === status).map((task) => (
                    <motion.div
                      key={task.id}
                      layoutId={task.id.toString()}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="cursor-grab active:cursor-grabbing"
                    >
                      <Card className="shadow-sm hover:shadow-md transition-shadow">
                        <CardContent className="p-4 space-y-3">
                          <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${PRIORITIES[task.priority]}`}>
                            {task.priority}
                          </span>
                          <h4 className="font-semibold text-sm leading-tight">{task.title}</h4>
                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center gap-1.5">
                              <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary text-[10px] font-bold">
                                {task.assignee[0]}
                              </div>
                              <span className="text-[10px] text-muted-foreground">{task.assignee}</span>
                            </div>
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                              <Calendar size={10} />
                              {task.dueDate.split('-').slice(1).join('/')}
                            </span>
                          </div>
                          
                          <div className="flex gap-1 pt-2">
                            {STATUSES.filter(s => s !== status).map(s => (
                              <button 
                                key={s}
                                onClick={() => updateTaskStatus(task.id, s)}
                                className="text-[8px] bg-accent hover:bg-primary/10 hover:text-primary px-1.5 py-0.5 rounded uppercase font-bold transition-colors"
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Task Modal */}
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create Action Item">
        <form onSubmit={handleCreateTask} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Task Title</label>
            <Input 
              placeholder="What needs to be done?" 
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              required
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Priority</label>
              <select 
                className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Due Date</label>
              <Input 
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Assignee</label>
            <select 
              className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
              value={newTask.assignee}
              onChange={(e) => setNewTask({ ...newTask, assignee: e.target.value })}
            >
              <option>Sarah</option>
              <option>Alex</option>
              <option>James</option>
              <option>David</option>
            </select>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Create Task</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
