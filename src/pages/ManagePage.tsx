import { useState, useMemo } from "react";
import { leads, salesTeam, type Lead, type LeadStatus } from "@/data/leads";
import { StatusBadge } from "@/components/StatusBadge";
import { LeadScoreBadge } from "@/components/LeadScoreBadge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Calendar, Phone, MessageCircle, User, Clock } from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import { motion } from "framer-motion";

export default function ManagePage() {
  const [search, setSearch] = useState("");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

  const filtered = useMemo(() => {
    if (!search) return leads;
    const q = search.toLowerCase();
    return leads.filter((l) => l.name.toLowerCase().includes(q) || l.id.includes(q));
  }, [search]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Lead Management</h1>
        <p className="text-sm text-muted-foreground mt-1">Update statuses, assign leads, and schedule follow-ups</p>
      </div>

      <div className="grid grid-cols-5 gap-6">
        {/* Lead list */}
        <div className="col-span-2 space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search leads..." className="pl-9 bg-card" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto pr-1">
            {filtered.map((lead) => (
              <motion.div
                key={lead.id}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`rounded-xl border p-3 cursor-pointer transition-all card-shadow ${
                  selectedLead?.id === lead.id ? "ring-2 ring-primary bg-card" : "bg-card hover:bg-muted/30"
                }`}
                onClick={() => setSelectedLead(lead)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <LeadScoreBadge score={lead.score} />
                    <div>
                      <p className="text-sm font-medium">{lead.name}</p>
                      <p className="text-xs text-muted-foreground">{lead.carModel}</p>
                    </div>
                  </div>
                  <StatusBadge status={lead.status} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Management panel */}
        <div className="col-span-3">
          {selectedLead ? (
            <ManagePanel lead={selectedLead} />
          ) : (
            <div className="flex items-center justify-center h-96 rounded-xl border bg-card card-shadow">
              <p className="text-muted-foreground text-sm">Select a lead to manage</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ManagePanel({ lead }: { lead: Lead }) {
  const [status, setStatus] = useState(lead.status);
  const [assignee, setAssignee] = useState(lead.assignedTo);
  const [followUp, setFollowUp] = useState(lead.followUpDate ? format(new Date(lead.followUpDate), "yyyy-MM-dd") : "");
  const [note, setNote] = useState("");

  const handleSave = () => toast.success(`Lead ${lead.name} updated successfully`);

  return (
    <motion.div initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <Card className="card-shadow">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">{lead.name}</CardTitle>
            <LeadScoreBadge score={lead.score} />
          </div>
          <p className="text-xs text-muted-foreground">{lead.id} · {lead.carModel}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Status</label>
              <Select value={status} onValueChange={(v) => setStatus(v as LeadStatus)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="New">New</SelectItem>
                  <SelectItem value="Contacted">Contacted</SelectItem>
                  <SelectItem value="Interested">Interested</SelectItem>
                  <SelectItem value="Not Interested">Not Interested</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-muted-foreground">Assigned To</label>
              <Select value={assignee} onValueChange={setAssignee}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {salesTeam.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground flex items-center gap-1"><Clock className="h-3 w-3" /> Follow-up Date</label>
            <Input type="date" value={followUp} onChange={(e) => setFollowUp(e.target.value)} />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-muted-foreground">Add Note</label>
            <Textarea placeholder="Enter interaction note..." value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
          </div>
          <div className="flex gap-2">
            <Button className="flex-1" onClick={handleSave}>Save Changes</Button>
            <Button variant="outline" size="icon" onClick={() => toast.info("Calling...")}><Phone className="h-4 w-4" /></Button>
            <Button variant="outline" size="icon" onClick={() => toast.info("WhatsApp...")}><MessageCircle className="h-4 w-4" /></Button>
          </div>
        </CardContent>
      </Card>

      {/* Activity history */}
      <Card className="card-shadow">
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Activity History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {lead.interactions.map((interaction) => (
              <div key={interaction.id} className="flex gap-3 text-sm">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-muted">
                  <User className="h-3 w-3 text-muted-foreground" />
                </div>
                <div>
                  <p>{interaction.description}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {format(new Date(interaction.date), "MMM d 'at' h:mm a")} · {interaction.by}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
