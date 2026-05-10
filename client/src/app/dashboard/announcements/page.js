"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Megaphone, 
  MessageSquare, 
  Heart, 
  Share2, 
  Plus, 
  Pin, 
  MoreVertical,
  Smile,
  Send
} from "lucide-react";
import Button from "@/components/ui/Button";
import Card, { CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import useWorkspaceStore from "@/store/workspaceStore";

const REACTIONS = ["👍", "❤️", "🔥", "🙌", "🚀"];

export default function AnnouncementsPage() {
  const activeWorkspace = useWorkspaceStore((state) => state.activeWorkspace);
  const isAdmin = activeWorkspace?.role === "Admin";

  const [announcements, setAnnouncements] = useState([
    {
      id: 1,
      author: "Sarah Chen",
      role: "Admin",
      content: "### System Upgrade Complete\nWe have successfully migrated the production database to the new high-performance cluster. You should notice **2x faster** load times across the dashboard.",
      timestamp: "2 hours ago",
      isPinned: true,
      reactions: { "🔥": 12, "🚀": 8 },
      comments: [
        { id: 1, user: "James", text: "Great work team!", time: "1h ago" }
      ]
    },
    {
      id: 2,
      author: "Alex Rivera",
      role: "Member",
      content: "Does anyone have the link to the updated branding guidelines? I need to check the color palette for the new landing page.",
      timestamp: "5 hours ago",
      isPinned: false,
      reactions: { "👍": 4 },
      comments: []
    }
  ]);

  const [newPost, setNewPost] = useState("");
  const [activeCommentId, setActiveCommentId] = useState(null);

  const handlePost = (e) => {
    e.preventDefault();
    if (!newPost.trim() || !isAdmin) return;
    
    setAnnouncements([
      {
        id: Date.now(),
        author: "You",
        role: "Admin",
        content: newPost,
        timestamp: "Just now",
        isPinned: false,
        reactions: {},
        comments: []
      },
      ...announcements
    ]);
    setNewPost("");
  };

  // Simple Markdown-like renderer
  const renderContent = (content) => {
    return content.split("\n").map((line, i) => {
      if (line.startsWith("### ")) return <h3 key={i} className="text-lg font-bold mt-4 mb-2">{line.replace("### ", "")}</h3>;
      if (line.includes("**")) {
        const parts = line.split("**");
        return (
          <p key={i} className="mb-2">
            {parts.map((p, j) => j % 2 === 1 ? <b key={j}>{p}</b> : p)}
          </p>
        );
      }
      return <p key={i} className="mb-2">{line}</p>;
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Create Announcement (Admin Only) */}
      {isAdmin ? (
        <Card className="border-primary/20 shadow-lg shadow-primary/5">
          <CardContent className="pt-6">
            <form onSubmit={handlePost} className="space-y-4">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold shrink-0">
                  A
                </div>
                <div className="flex-1 space-y-2">
                  <textarea
                    placeholder="Post a team announcement (Markdown supported: ###, **bold**)..."
                    className="w-full min-h-[120px] bg-transparent border-none focus:ring-0 resize-none text-sm placeholder:text-muted-foreground/50"
                    value={newPost}
                    onChange={(e) => setNewPost(e.target.value)}
                  />
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-border/50">
                <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Only admins can post announcements</p>
                <Button type="submit" disabled={!newPost.trim()}>
                  <Send size={16} className="mr-2" />
                  Broadcast
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <div className="bg-accent/30 p-4 rounded-xl border border-dashed text-center">
          <p className="text-xs text-muted-foreground">Only administrators can post new announcements in this workspace.</p>
        </div>
      )}

      {/* Feed */}
      <div className="space-y-6">
        <AnimatePresence mode="popLayout">
          {announcements.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              layout
            >
              <Card className={post.isPinned ? "border-primary/30" : ""}>
                <CardContent className="pt-6">
                  {/* Header */}
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-accent-foreground font-bold">
                        {post.author[0]}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-sm">{post.author}</h4>
                          {post.role === "Admin" && (
                            <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded font-bold uppercase">Staff</span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{post.timestamp}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {post.isPinned && (
                        <div className="flex items-center gap-1 text-[10px] font-bold text-primary bg-primary/5 px-2 py-1 rounded-full border border-primary/20">
                          <Pin size={12} className="rotate-45" />
                          PINNED
                        </div>
                      )}
                      <button className="p-2 hover:bg-accent rounded-lg text-muted-foreground">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="text-sm leading-relaxed mb-6 pl-1 pr-1 text-foreground/90">
                    {renderContent(post.content)}
                  </div>
                  
                  {/* Footer / Actions */}
                  <div className="flex flex-col gap-4 border-t pt-4">
                    {/* Reactions */}
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(post.reactions).map(([emoji, count]) => (
                        <button key={emoji} className="flex items-center gap-1.5 px-2 py-1 rounded-full bg-accent hover:bg-accent/80 text-xs border border-transparent hover:border-primary/30 transition-all">
                          <span>{emoji}</span>
                          <span className="font-bold">{count}</span>
                        </button>
                      ))}
                      <button className="w-7 h-7 rounded-full bg-accent flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors">
                        <Smile size={16} />
                      </button>
                    </div>

                    <div className="flex items-center gap-6">
                      <button 
                        onClick={() => setActiveCommentId(activeCommentId === post.id ? null : post.id)}
                        className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors"
                      >
                        <MessageSquare size={16} />
                        {post.comments.length} Comments
                      </button>
                      <button className="flex items-center gap-2 text-xs text-muted-foreground hover:text-primary transition-colors">
                        <Share2 size={16} />
                        Share
                      </button>
                    </div>

                    {/* Comments Section */}
                    {activeCommentId === post.id && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        className="pt-4 space-y-4"
                      >
                        {post.comments.map((comment) => (
                          <div key={comment.id} className="flex gap-3 bg-accent/20 p-3 rounded-xl border border-accent/30">
                            <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-[10px] font-bold shrink-0">
                              {comment.user[0]}
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-bold text-xs">{comment.user}</span>
                                <span className="text-[10px] text-muted-foreground">{comment.time}</span>
                              </div>
                              <p className="text-xs">{comment.text}</p>
                            </div>
                          </div>
                        ))}
                        <div className="flex gap-2">
                          <Input placeholder="Write a comment..." className="text-xs h-8" />
                          <Button size="sm" className="h-8">Post</Button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
