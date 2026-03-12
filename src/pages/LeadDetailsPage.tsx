import { useParams, useNavigate } from "react-router-dom";
import { leads } from "@/data/leads";
import { StatusBadge } from "@/components/StatusBadge";
import { SourceIcon } from "@/components/SourceIcon";
import { LeadScoreBadge } from "@/components/LeadScoreBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Phone, MessageCircle, Mail, MapPin, Calendar, User, Car } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { toast } from "sonner";
import { motion } from "framer-motion";

const interactionIcons: Record<string, React.ElementType> = {
  call: Phone,
  email: Mail,
  whatsapp: MessageCircle,
  note: User,
  status_change: Calendar,
  system: Calendar,
};

export default function LeadDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const lead = leads.find((l) => l.id === id);
  const [newNote, setNewNote] = useState("");

  if (!lead) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">Lead not found</p>
      </div>
    );
  }

  const handleAddNote = () => {
    if (!newNote.trim()) return;
    toast.success("Note added successfully");
    setNewNote("");
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={() => navigate("/leads")}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold tracking-tight">{lead.name}</h1>
          <p className="text-sm text-muted-foreground">Lead ID: {lead.id}</p>
        </div>
        <LeadScoreBadge score={lead.score} />
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Left column */}
        <div className="col-span-2 space-y-6">
          {/* Customer info */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="card-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Customer Information</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <InfoRow icon={User} label="Name" value={lead.name} />
                  <InfoRow icon={Phone} label="Phone" value={lead.phone} />
                  <InfoRow icon={Mail} label="Email" value={lead.email} />
                  <InfoRow icon={MapPin} label="Location" value={lead.location} />
                  <InfoRow icon={Car} label="Interested In" value={lead.carModel} />
                  <div className="flex items-start gap-3">
                    <div className="text-muted-foreground text-xs mt-0.5">Source</div>
                    <SourceIcon source={lead.source} />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="card-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Interaction Timeline</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {lead.interactions.map((interaction) => {
                    const Icon = interactionIcons[interaction.type] || Calendar;
                    return (
                      <div key={interaction.id} className="flex gap-3">
                        <div className="flex flex-col items-center">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                            <Icon className="h-3.5 w-3.5 text-muted-foreground" />
                          </div>
                          <div className="w-px flex-1 bg-border mt-1" />
                        </div>
                        <div className="pb-4">
                          <p className="text-sm">{interaction.description}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {format(new Date(interaction.date), "MMM d, yyyy 'at' h:mm a")} · {interaction.by}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Status & actions */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}>
            <Card className="card-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <StatusBadge status={lead.status} />
                <p className="text-xs text-muted-foreground">Assigned to {lead.assignedTo}</p>
                {lead.followUpDate && (
                  <div className="rounded-lg bg-warning/10 p-3 text-xs">
                    <p className="font-medium text-warning">Follow-up Reminder</p>
                    <p className="text-muted-foreground mt-0.5">{format(new Date(lead.followUpDate), "MMM d, yyyy")}</p>
                  </div>
                )}
                <div className="flex gap-2 pt-2">
                  <Button size="sm" className="flex-1 gap-1.5" onClick={() => toast.info("Initiating call...")}>
                    <Phone className="h-3.5 w-3.5" /> Call
                  </Button>
                  <Button size="sm" variant="outline" className="flex-1 gap-1.5" onClick={() => toast.info("Opening WhatsApp...")}>
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Notes */}
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="card-shadow">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Notes</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {lead.notes.map((note, i) => (
                  <div key={i} className="rounded-lg bg-muted p-3 text-sm">{note}</div>
                ))}
                <Textarea
                  placeholder="Add a note..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  rows={3}
                />
                <Button size="sm" className="w-full" onClick={handleAddNote}>Add Note</Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <Icon className="h-4 w-4 text-muted-foreground mt-0.5 shrink-0" />
      <div>
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-medium">{value}</p>
      </div>
    </div>
  );
}
