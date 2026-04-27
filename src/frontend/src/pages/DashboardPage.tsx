import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ClipboardList,
  MapPin,
  Users,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  useAssignments,
  useCommunityNeeds,
  useDashboardStats,
  useVolunteers,
} from "../hooks/useBackend";
import { formatPriority } from "../lib/utils";
import { AssignmentStatus, NeedStatus, Priority } from "../types";
import type { CommunityNeed } from "../types";

// ── colour tokens wired to CSS custom properties ──────────────────────────────
const CHART_TEAL = "oklch(var(--primary))";
const CHART_CORAL = "oklch(var(--accent))";
const CHART_SLATE = "oklch(var(--secondary))";

// ── Stat card ─────────────────────────────────────────────────────────────────
interface StatCardProps {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  sub?: string;
  loading?: boolean;
  ocid: string;
}

function StatCard({ label, value, icon, sub, loading, ocid }: StatCardProps) {
  return (
    <Card data-ocid={ocid} className="shadow-subtle">
      <CardContent className="pt-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm text-muted-foreground font-medium leading-none mb-1 truncate">
              {label}
            </p>
            {loading ? (
              <Skeleton className="h-8 w-24 mt-1" />
            ) : (
              <p className="text-3xl font-bold text-foreground tracking-tight">
                {value}
              </p>
            )}
            {sub && !loading && (
              <p className="text-xs text-muted-foreground mt-1">{sub}</p>
            )}
          </div>
          <div className="p-2.5 rounded-lg bg-primary/10 text-primary shrink-0">
            {icon}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Demand vs Supply bar chart ────────────────────────────────────────────────
function DemandSupplyChart({
  volunteers,
  needs,
  loading,
}: {
  volunteers: { skills: string[] }[];
  needs: { requiredSkills: string[]; status: NeedStatus }[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card className="shadow-subtle">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Demand vs Supply by Skill</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-56 w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  // Aggregate skill counts
  const skillMap: Record<string, { demand: number; supply: number }> = {};

  for (const n of needs.filter((n) => n.status === NeedStatus.open)) {
    for (const s of n.requiredSkills) {
      const k = s.toLowerCase();
      if (!skillMap[k]) skillMap[k] = { demand: 0, supply: 0 };
      skillMap[k].demand += 1;
    }
  }
  for (const v of volunteers) {
    for (const s of v.skills) {
      const k = s.toLowerCase();
      if (!skillMap[k]) skillMap[k] = { demand: 0, supply: 0 };
      skillMap[k].supply += 1;
    }
  }

  const chartData = Object.entries(skillMap)
    .map(([skill, vals]) => ({
      skill: skill.charAt(0).toUpperCase() + skill.slice(1),
      Demand: vals.demand,
      Supply: vals.supply,
    }))
    .sort((a, b) => b.Demand - a.Demand)
    .slice(0, 8);

  const isEmpty = chartData.length === 0;

  return (
    <Card data-ocid="dashboard.demand_supply.card" className="shadow-subtle">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Demand vs Supply by Skill</CardTitle>
      </CardHeader>
      <CardContent>
        {isEmpty ? (
          <div
            data-ocid="dashboard.demand_supply.empty_state"
            className="h-56 flex flex-col items-center justify-center text-muted-foreground gap-2"
          >
            <ClipboardList className="w-10 h-10 opacity-30" />
            <p className="text-sm">
              No data yet — add volunteers and needs to see the chart.
            </p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={chartData} barCategoryGap="30%">
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(var(--border))"
              />
              <XAxis
                dataKey="skill"
                tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "oklch(var(--muted-foreground))" }}
                axisLine={false}
                tickLine={false}
                allowDecimals={false}
              />
              <Tooltip
                contentStyle={{
                  background: "oklch(var(--card))",
                  border: "1px solid oklch(var(--border))",
                  borderRadius: "8px",
                  fontSize: 12,
                }}
              />
              <Legend
                wrapperStyle={{
                  fontSize: 12,
                  color: "oklch(var(--muted-foreground))",
                }}
              />
              <Bar dataKey="Demand" fill={CHART_TEAL} radius={[4, 4, 0, 0]} />
              <Bar dataKey="Supply" fill={CHART_CORAL} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}
      </CardContent>
    </Card>
  );
}

// ── Assignment status pie chart ───────────────────────────────────────────────
const PIE_COLORS = [CHART_TEAL, CHART_CORAL, CHART_SLATE];

function AssignmentPieChart({
  stats,
  loading,
}: {
  stats: {
    assignedNeeds: bigint;
    openNeeds: bigint;
    completedNeeds: bigint;
  } | null;
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card className="shadow-subtle">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Assignment Status</CardTitle>
        </CardHeader>
        <CardContent>
          <Skeleton className="h-56 w-full rounded-lg" />
        </CardContent>
      </Card>
    );
  }

  const assigned = Number(stats?.assignedNeeds ?? 0);
  const open = Number(stats?.openNeeds ?? 0);
  const completed = Number(stats?.completedNeeds ?? 0);
  const total = assigned + open + completed;

  const pieData = [
    { name: "Assigned", value: assigned },
    { name: "Open", value: open },
    { name: "Completed", value: completed },
  ].filter((d) => d.value > 0);

  return (
    <Card data-ocid="dashboard.assignment_pie.card" className="shadow-subtle">
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Assignment Status</CardTitle>
      </CardHeader>
      <CardContent>
        {total === 0 ? (
          <div
            data-ocid="dashboard.assignment_pie.empty_state"
            className="h-56 flex flex-col items-center justify-center text-muted-foreground gap-2"
          >
            <CheckCircle2 className="w-10 h-10 opacity-30" />
            <p className="text-sm">No assignments recorded yet.</p>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="55%" height={200}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={80}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {pieData.map((entry, i) => (
                    <Cell
                      key={entry.name}
                      fill={PIE_COLORS[i % PIE_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: "oklch(var(--card))",
                    border: "1px solid oklch(var(--border))",
                    borderRadius: "8px",
                    fontSize: 12,
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-3 flex-1 min-w-0">
              {pieData.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-3 h-3 rounded-full shrink-0"
                    style={{ background: PIE_COLORS[i % PIE_COLORS.length] }}
                  />
                  <span className="text-sm text-muted-foreground truncate">
                    {d.name}
                  </span>
                  <span className="ml-auto text-sm font-semibold text-foreground">
                    {d.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Priority hotspots table ───────────────────────────────────────────────────
const PRIORITY_ORDER: Record<Priority, number> = {
  [Priority.critical]: 0,
  [Priority.high]: 1,
  [Priority.medium]: 2,
  [Priority.low]: 3,
};

function daysUntilDeadline(deadline: bigint | undefined): string {
  if (!deadline) return "—";
  const ms = Number(deadline) / 1_000_000;
  const diff = ms - Date.now();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  if (days < 0) return `${Math.abs(days)}d overdue`;
  if (days === 0) return "Today";
  return `${days}d`;
}

function HotspotsTable({
  needs,
  loading,
}: {
  needs: CommunityNeed[];
  loading: boolean;
}) {
  if (loading) {
    return (
      <Card className="shadow-subtle">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Priority Hotspots</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[1, 2, 3, 4, 5].map((i) => (
            <Skeleton key={i} className="h-10 w-full rounded-md" />
          ))}
        </CardContent>
      </Card>
    );
  }

  const hotspots = needs
    .filter((n) => n.status === NeedStatus.open)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority])
    .slice(0, 5);

  return (
    <Card data-ocid="dashboard.hotspots.card" className="shadow-subtle">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <AlertTriangle className="w-4 h-4 text-accent" />
          Priority Hotspots
          <span className="ml-auto text-xs font-normal text-muted-foreground">
            Top 5 open needs
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {hotspots.length === 0 ? (
          <div
            data-ocid="dashboard.hotspots.empty_state"
            className="py-12 flex flex-col items-center justify-center text-muted-foreground gap-2"
          >
            <CheckCircle2 className="w-10 h-10 opacity-30" />
            <p className="text-sm">No open community needs — great work!</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Need
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Priority
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden sm:table-cell">
                    Location
                  </th>
                  <th className="text-left px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">
                    Skills Required
                  </th>
                  <th className="text-right px-4 py-2.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Deadline
                  </th>
                </tr>
              </thead>
              <tbody>
                {hotspots.map((need, idx) => {
                  const prio = formatPriority(need.priority);
                  const days = daysUntilDeadline(need.deadline);
                  const isOverdue = days.includes("overdue");
                  return (
                    <tr
                      key={need.id.toString()}
                      data-ocid={`dashboard.hotspots.item.${idx + 1}`}
                      className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors"
                    >
                      <td className="px-4 py-3 font-medium text-foreground max-w-[180px] truncate">
                        {need.title}
                      </td>
                      <td className="px-4 py-3">
                        <Badge
                          variant="outline"
                          className={`text-xs font-semibold ${prio.className}`}
                        >
                          {prio.label}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 hidden sm:table-cell">
                        <span className="flex items-center gap-1 text-muted-foreground">
                          <MapPin className="w-3 h-3 shrink-0" />
                          <span className="truncate max-w-[120px]">
                            {need.location}
                          </span>
                        </span>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <div className="flex flex-wrap gap-1">
                          {need.requiredSkills.slice(0, 3).map((s) => (
                            <Badge
                              key={s}
                              variant="outline"
                              className="text-xs bg-primary/8 text-primary border-primary/20"
                            >
                              {s}
                            </Badge>
                          ))}
                          {need.requiredSkills.length > 3 && (
                            <Badge
                              variant="outline"
                              className="text-xs bg-muted text-muted-foreground border-border"
                            >
                              +{need.requiredSkills.length - 3}
                            </Badge>
                          )}
                        </div>
                      </td>
                      <td
                        className={`px-4 py-3 text-right text-xs font-semibold tabular-nums ${
                          isOverdue
                            ? "text-destructive"
                            : "text-muted-foreground"
                        }`}
                      >
                        <span className="flex items-center justify-end gap-1">
                          <Calendar className="w-3 h-3" />
                          {days}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ── Main dashboard ────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const { data: stats, isLoading: statsLoading } = useDashboardStats();
  const { data: volunteers = [], isLoading: volLoading } = useVolunteers();
  const { data: needs = [], isLoading: needsLoading } = useCommunityNeeds();
  const { data: assignments = [], isLoading: assignLoading } = useAssignments();

  const openAssignments = assignments.filter(
    (a) => a.status !== AssignmentStatus.completed,
  ).length;
  const completedAssignments = assignments.filter(
    (a) => a.status === AssignmentStatus.completed,
  ).length;

  const statsLoaded = !statsLoading;

  return (
    <div data-ocid="dashboard.page" className="space-y-6 p-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-muted-foreground mt-0.5">
          Resource allocation overview — live from the backend
        </p>
      </div>

      {/* ── Stats row ── */}
      <div
        data-ocid="dashboard.stats.section"
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <StatCard
          ocid="dashboard.stats.total_volunteers"
          label="Total Volunteers"
          value={
            statsLoaded
              ? Number(stats?.totalVolunteers ?? 0).toLocaleString()
              : "—"
          }
          icon={<Users className="w-5 h-5" />}
          sub={`${Number(stats?.activeVolunteers ?? 0)} active`}
          loading={statsLoading}
        />
        <StatCard
          ocid="dashboard.stats.active_volunteers"
          label="Active Volunteers"
          value={
            statsLoaded
              ? Number(stats?.activeVolunteers ?? 0).toLocaleString()
              : "—"
          }
          icon={<Users className="w-5 h-5" />}
          loading={statsLoading}
        />
        <StatCard
          ocid="dashboard.stats.open_tasks"
          label="Open Tasks"
          value={
            statsLoaded ? Number(stats?.openNeeds ?? 0).toLocaleString() : "—"
          }
          icon={<ClipboardList className="w-5 h-5" />}
          sub={`${openAssignments} active assignments`}
          loading={statsLoading}
        />
        <StatCard
          ocid="dashboard.stats.assignments_week"
          label="Assignments This Week"
          value={
            statsLoaded
              ? Number(stats?.assignmentsThisWeek ?? 0).toLocaleString()
              : "—"
          }
          icon={<CheckCircle2 className="w-5 h-5" />}
          sub={`${completedAssignments} completed total`}
          loading={statsLoading}
        />
      </div>

      {/* ── Charts row ── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <DemandSupplyChart
            volunteers={volunteers}
            needs={needs}
            loading={volLoading || needsLoading}
          />
        </div>
        <div>
          <AssignmentPieChart
            stats={
              stats
                ? {
                    assignedNeeds: stats.assignedNeeds,
                    openNeeds: stats.openNeeds,
                    completedNeeds: stats.completedNeeds,
                  }
                : null
            }
            loading={statsLoading}
          />
        </div>
      </div>

      {/* ── Priority hotspots ── */}
      <HotspotsTable needs={needs} loading={needsLoading || assignLoading} />
    </div>
  );
}
