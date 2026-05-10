"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, MoreVertical, UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card, { CardContent } from "@/components/ui/Card";

const teamMembers = [
  { id: 1, name: "Sarah Chen", role: "Product Manager", email: "sarah@example.com", status: "Online" },
  { id: 2, name: "Alex Rivera", role: "Lead Designer", email: "alex@example.com", status: "Away" },
  { id: 3, name: "James Wilson", role: "Fullstack Developer", email: "james@example.com", status: "Online" },
  { id: 4, name: "Elena Kostic", role: "QA Engineer", email: "elena@example.com", status: "Offline" },
  { id: 5, name: "David Park", role: "DevOps", email: "david@example.com", status: "Online" },
  { id: 6, name: "Lisa Wong", role: "Frontend Developer", email: "lisa@example.com", status: "Online" },
];

export default function TeamPage() {
  const [email, setEmail] = useState("");

  const handleInvite = (e) => {
    e.preventDefault();
    alert(`Invited ${email}`);
    setEmail("");
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Team Members</h2>
          <p className="text-muted-foreground text-sm">Manage your team and their roles.</p>
        </div>
      </div>

      {/* Invite Section */}
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={handleInvite} className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-sm font-medium">Invite by Email</label>
              <Input 
                placeholder="colleague@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                type="email"
                required
              />
            </div>
            <div className="w-full md:w-auto">
              <Button type="submit" className="w-full">
                <UserPlus size={18} className="mr-2" />
                Invite Member
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {teamMembers.map((member, idx) => (
          <motion.div
            key={member.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.05 }}
          >
            <Card className="hover:border-primary/50 transition-colors group">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start mb-4">
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                      {member.name[0]}
                    </div>
                    <div className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-background ${
                      member.status === "Online" ? "bg-green-500" :
                      member.status === "Away" ? "bg-yellow-500" :
                      "bg-slate-400"
                    }`} />
                  </div>
                  <button className="text-muted-foreground hover:text-foreground">
                    <MoreVertical size={18} />
                  </button>
                </div>
                
                <div>
                  <h4 className="font-semibold">{member.name}</h4>
                  <p className="text-xs text-muted-foreground mb-4">{member.role}</p>
                </div>

                <div className="space-y-2 pt-4 border-t">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail size={14} />
                    {member.email}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <MapPin size={14} />
                    San Francisco, CA
                  </div>
                </div>

                <div className="mt-6 flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1">Message</Button>
                  <Button variant="outline" size="sm" className="flex-1">Profile</Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
