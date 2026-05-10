import { create } from "zustand";

const useWorkspaceStore = create((set) => ({
  workspaces: [
    { id: 1, name: "Engineering Team", description: "Core product development", color: "#3b82f6", role: "Admin" },
    { id: 2, name: "Marketing Hub", description: "Growth and campaigns", color: "#ec4899", role: "Member" },
  ],
  activeWorkspace: { id: 1, name: "Engineering Team", description: "Core product development", color: "#3b82f6", role: "Admin" },
  
  setActiveWorkspace: (workspace) => set({ activeWorkspace: workspace }),
  addWorkspace: (workspace) => set((state) => ({ 
    workspaces: [...state.workspaces, { ...workspace, id: Date.now(), role: "Admin" }] 
  })),
}));

export default useWorkspaceStore;
