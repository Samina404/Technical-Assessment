"use client";

import { useState } from "react";
import { ChevronDown, Plus, Check } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import useWorkspaceStore from "@/store/workspaceStore";
import { cn } from "@/lib/utils";
import CreateWorkspaceModal from "./CreateWorkspaceModal";

export default function WorkspaceSwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { workspaces, activeWorkspace, setActiveWorkspace } = useWorkspaceStore();

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-3 w-full p-2 rounded-xl hover:bg-accent transition-colors border border-transparent hover:border-border"
      >
        <div 
          className="w-8 h-8 rounded-lg shrink-0 flex items-center justify-center text-white font-bold text-xs"
          style={{ backgroundColor: activeWorkspace?.color }}
        >
          {activeWorkspace?.name[0]}
        </div>
        <div className="flex-1 text-left min-w-0">
          <p className="text-sm font-semibold truncate">{activeWorkspace?.name}</p>
          <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{activeWorkspace?.role}</p>
        </div>
        <ChevronDown size={16} className={cn("text-muted-foreground transition-transform", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.95 }}
              className="absolute top-full left-0 right-0 mt-2 p-2 glass z-50 rounded-xl space-y-1 shadow-2xl"
            >
              <p className="px-2 py-1 text-[10px] font-bold text-muted-foreground uppercase">Your Workspaces</p>
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  onClick={() => {
                    setActiveWorkspace(ws);
                    setIsOpen(false);
                  }}
                  className={cn(
                    "flex items-center gap-3 w-full p-2 rounded-lg text-sm transition-colors",
                    ws.id === activeWorkspace?.id ? "bg-primary/10 text-primary" : "hover:bg-accent"
                  )}
                >
                  <div 
                    className="w-6 h-6 rounded flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ backgroundColor: ws.color }}
                  >
                    {ws.name[0]}
                  </div>
                  <span className="flex-1 text-left truncate">{ws.name}</span>
                  {ws.id === activeWorkspace?.id && <Check size={14} />}
                </button>
              ))}
              <div className="h-px bg-border my-2" />
              <button 
                onClick={() => {
                  setIsModalOpen(true);
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 w-full p-2 rounded-lg text-sm hover:bg-accent transition-colors text-muted-foreground hover:text-foreground"
              >
                <Plus size={16} />
                Create Workspace
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CreateWorkspaceModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
