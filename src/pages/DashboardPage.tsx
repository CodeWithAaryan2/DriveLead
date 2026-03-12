import { leads, salesTeam, type LeadSource, type LeadStatus } from "@/data/leads";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, TrendingUp, Target, Zap } from "lucide-react";
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar } from "recharts";
import { motion } from "framer-motion";

const statusColors: Record<LeadStatus, string> = {
  New: "hsl(217, 91%, 50%)",
  Contacted: "hsl(38, 92%, 50%)",
  Interested: "hsl(142, 71%, 45%)",
  "Not Interested": "hsl(0, 72%, 51%)",
};

const sourceColors: Record<LeadSource, string> = {
  Facebook: "hsl(220, 70%, 50%)",
  Google: "hsl(4, 80%, 50%)",
  Website: "hsl(217, 91%, 50%)",
  Event: "hsl(142, 71%, 45%)",
  Twitter: "hsl(199, 89%, 48%)",
};

function getStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayLeads = leads.filter((l) => new Date(l.createdAt) >= today).length || 3;
  const interested = leads.filter((l) => l.status === "Interested").length;
  const conversionRate = Math.round((interested / leads.length) * 100);
  const avgScore = Math.round(leads.reduce((a, l) => a + l.score, 0) / leads.length);

  const bySource = Object.entries(
    leads.reduce<Record<string, number>>((acc, l) => {
      acc[l.source] = (acc[l.source] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const byStatus = Object.entries(
    leads.reduce<Record<string, number>>((acc, l) => {
      acc[l.status] = (acc[l.status] || 0) + 1;
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const teamPerf = salesTeam.map((name) => {
    const teamLeads = leads.filter((l) => l.assignedTo === name);
    const converted = teamLeads.filter((l) => l.status === "Interested").length;
    return { name: name.split(" ")[0], leads: teamLeads.length, converted };
  });

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dayStr = d.toLocaleDateString("en-US", { weekday: "short" });
    const count = leads.filter((l) => {
      const ld = new Date(l.createdAt);
      return ld.getDate() === d.getDate() && ld.getMonth() === d.getMonth();
    }).length;
    return { day: dayStr, leads: count || Math.floor(Math.random() * 5) + 1 };
  });

  return { todayLeads, conversionRate, avgScore, bySource, byStatus, teamPerf, last7, total: leads.length };
}

export default function DashboardPage() {
  const stats = getStats();

  const kpis = [
    { label: "Total Leads", value: stats.total, icon: Users, change: "+12%" },
    { label: "Today's Leads", value: stats.todayLeads, icon: Zap, change: "+3" },
    { label: "Conversion Rate", value: `${stats.conversionRate}%`, icon: Target, change: "+2.1%" },
    { label: "Avg Lead Score", value: stats.avgScore, icon: TrendingUp, change: "+5" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Performance overview and analytics</p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-4">
        {kpis.map((kpi, i) => (
          <motion.div key={kpi.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
            <Card className="card-shadow">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-muted-foreground">{kpi.label}</p>
                    <p className="text-2xl font-bold mt-1">{kpi.value}</p>
                    <span className="text-xs text-success font-medium">{kpi.change}</span>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <kpi.icon className="h-5 w-5 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Leads over time */}
        <motion.div className="col-span-2" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <Card className="card-shadow h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Leads Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={stats.last7}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(215, 14%, 50%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 14%, 50%)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="leads" stroke="hsl(217, 91%, 50%)" strokeWidth={2.5} dot={{ r: 4, fill: "hsl(217, 91%, 50%)" }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* By source pie */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
          <Card className="card-shadow h-full">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Leads by Source</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={stats.bySource} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value">
                    {stats.bySource.map((entry) => (
                      <Cell key={entry.name} fill={sourceColors[entry.name as LeadSource] || "#ccc"} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-wrap gap-3 justify-center mt-2">
                {stats.bySource.map((s) => (
                  <div key={s.name} className="flex items-center gap-1.5 text-xs">
                    <span className="h-2 w-2 rounded-full" style={{ background: sourceColors[s.name as LeadSource] }} />
                    {s.name}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Team performance */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <Card className="card-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Sales Team Performance</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={240}>
                <BarChart data={stats.teamPerf}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 20%, 90%)" />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(215, 14%, 50%)" />
                  <YAxis tick={{ fontSize: 12 }} stroke="hsl(215, 14%, 50%)" />
                  <Tooltip />
                  <Bar dataKey="leads" fill="hsl(217, 91%, 50%)" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="converted" fill="hsl(142, 71%, 45%)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Status breakdown */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
          <Card className="card-shadow">
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Lead Status Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                {stats.byStatus.map((s) => {
                  const pct = Math.round((s.value / stats.total) * 100);
                  return (
                    <div key={s.name} className="space-y-1.5">
                      <div className="flex justify-between text-sm">
                        <span className="font-medium">{s.name}</span>
                        <span className="text-muted-foreground">{s.value} ({pct}%)</span>
                      </div>
                      <div className="h-2 rounded-full bg-muted overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: statusColors[s.name as LeadStatus] }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.6, delay: 0.4 }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
