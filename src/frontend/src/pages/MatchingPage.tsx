import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  CheckCircle2,
  ClipboardList,
  Loader2,
  Sparkles,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { toast } from "sonner";
import {
  useAssignments,
  useCommunityNeeds,
  useCompleteAssignment,
  useRunMatching,
  useVolunteers,
} from "../hooks/useBackend";
import { cn, formatAssignmentStatus, formatDate } from "../lib/utils";
import type { Assignment } from "../types";
import { AssignmentStatus } from "../types";

// ── Score bar ────────────────────────────────────────────────────────────────
function MatchScoreBar({ score }: { score: bigint }) {
  const n = Number(score);
  const barColor =
    n >= 75
      ? "bg-primary" // teal
      : n >= 50
        ? "bg-amber-500" // amber
        : "bg-destructive"; // red/coral
  const textColor =
    n >= 75 ? "text-primary" : n >= 50 ? "text-amber-600" : "text-destructive";
  return (
    <div className="flex items-center gap-2 min-w-0">
      <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden min-w-[80px]">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-500",
            barColor,
          )}
          style={{ width: `${Math.min(n, 100)}%` }}
        />
      </div>
      <span
        className={cn(
          "text-sm font-semibold tabular-nums w-10 shrink-0",
          textColor,
        )}
      >
        {n}%
      </span>
    </div>
  );
}

// ── Stat card ────────────────────────────────────────────────────────────────
function StatCard({
  label,
  value,
  icon: Icon,
  accent,
}: {
  label: string;
  value: number | string;
  icon: React.ElementType;
  accent?: boolean;
}) {
  return (
    <Card
      className={cn(
        "card-outline shadow-subtle transition-smooth hover:shadow-elevated",
        accent && "border-primary/30 bg-primary/5",
      )}
    >
      <CardContent className="pt-5 pb-4 px-5 flex items-center gap-4">
        <div
          className={cn(
            "p-2.5 rounded-lg shrink-0",
            accent
              ? "bg-primary/15 text-primary"
              : "bg-muted text-muted-foreground",
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0">
          <p className="text-2xl font-bold text-foreground tabular-nums leading-none mb-0.5">
            {value}
          </p>
          <p className="text-xs text-muted-foreground truncate">{label}</p>
        </div>
      </CardContent>
    </Card>
  );
}

// ── Empty state ──────────────────────────────────────────────────────────────
function EmptyAssignments({
  onRun,
  loading,
}: { onRun: () => void; loading: boolean }) {
  return (
    <div
      data-ocid="matching.empty_state"
      className="flex flex-col items-center justify-center py-20 gap-5 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
        <Sparkles className="w-8 h-8 text-primary" />
      </div>
      <div className="max-w-sm">
        <h3 className="text-lg font-semibold text-foreground mb-1">
          No assignments yet
        </h3>
        <p className="text-sm text-muted-foreground">
          Run the smart matching engine to automatically pair volunteers with
          community needs based on skills, location, and priority.
        </p>
      </div>
      <Button
        data-ocid="matching.run_button_empty"
        size="lg"
        onClick={onRun}
        disabled={loading}
        className="gap-2"
      >
        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin" />
        ) : (
          <Zap className="w-4 h-4" />
        )}
        {loading ? "Running…" : "Run Matching Engine"}
      </Button>
    </div>
  );
}

// ── Assignment row ───────────────────────────────────────────────────────────
function AssignmentRow({
  assignment,
  index,
  volunteerName,
  taskTitle,
  onComplete,
  completing,
}: {
  assignment: Assignment;
  index: number;
  volunteerName: string;
  taskTitle: string;
  onComplete: (id: bigint) => void;
  completing: boolean;
}) {
  const statusFmt = formatAssignmentStatus(assignment.status);
  const isActive = assignment.status === AssignmentStatus.active;

  return (
    <TableRow
      data-ocid={`matching.item.${index}`}
      className="hover:bg-muted/30 transition-colors duration-150"
    >
      <TableCell className="font-medium text-foreground max-w-[140px]">
        <span className="truncate block" title={volunteerName}>
          {volunteerName}
        </span>
      </TableCell>
      <TableCell className="max-w-[160px]">
        <span className="truncate block text-foreground" title={taskTitle}>
          {taskTitle}
        </span>
      </TableCell>
      <TableCell className="min-w-[140px]">
        <MatchScoreBar score={assignment.matchScore} />
      </TableCell>
      <TableCell className="max-w-[220px]">
        <p className="text-sm text-muted-foreground line-clamp-2 leading-snug">
          {assignment.matchReason}
        </p>
      </TableCell>
      <TableCell className="whitespace-nowrap text-muted-foreground text-sm">
        {formatDate(assignment.assignedAt)}
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn("text-xs border capitalize", statusFmt.className)}
        >
          {statusFmt.label}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        {isActive ? (
          <Button
            data-ocid={`matching.complete_button.${index}`}
            size="sm"
            variant="outline"
            onClick={() => onComplete(assignment.id)}
            disabled={completing}
            className="gap-1.5 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary transition-smooth"
          >
            {completing ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <CheckCircle2 className="w-3.5 h-3.5" />
            )}
            Complete
          </Button>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </TableCell>
    </TableRow>
  );
}

// ── Main page ────────────────────────────────────────────────────────────────
export default function MatchingPage() {
  const { data: assignments = [], isLoading: loadingAssignments } =
    useAssignments();
  const { data: volunteers = [] } = useVolunteers();
  const { data: needs = [] } = useCommunityNeeds();
  const runMatching = useRunMatching();
  const completeAssignment = useCompleteAssignment();

  // Build lookup maps
  const volunteerMap = new Map(volunteers.map((v) => [String(v.id), v.name]));
  const needMap = new Map(needs.map((n) => [String(n.id), n.title]));

  // Stats
  const total = assignments.length;
  const active = assignments.filter(
    (a) => a.status === AssignmentStatus.active,
  ).length;
  const oneWeekAgo = BigInt(Date.now() - 7 * 24 * 60 * 60 * 1000) * 1_000_000n;
  const completedThisWeek = assignments.filter(
    (a) =>
      a.status === AssignmentStatus.completed && a.assignedAt >= oneWeekAgo,
  ).length;

  // Sort: active first, then by score desc
  const sorted = [...assignments].sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === AssignmentStatus.active ? -1 : 1;
    }
    return Number(b.matchScore) - Number(a.matchScore);
  });

  function handleRunMatching() {
    runMatching.mutate(undefined, {
      onSuccess: (newAssignments) => {
        const count = newAssignments.length;
        toast.success(
          count > 0
            ? `✅ ${count} new assignment${count !== 1 ? "s" : ""} created`
            : "Matching complete — no new matches found",
          { duration: 5000 },
        );
      },
      onError: () => {
        toast.error("Matching failed. Please try again.");
      },
    });
  }

  function handleComplete(id: bigint) {
    completeAssignment.mutate(id, {
      onSuccess: (ok) => {
        if (ok) toast.success("Assignment marked as complete");
        else toast.error("Could not complete assignment");
      },
      onError: () => toast.error("Error completing assignment"),
    });
  }

  return (
    <div data-ocid="matching.page" className="space-y-6">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground font-display">
            Smart Volunteer Matching
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Automatically pair volunteers to community needs using skill
            matching and priority scoring.
          </p>
        </div>
        <Button
          data-ocid="matching.run_button"
          size="lg"
          onClick={handleRunMatching}
          disabled={runMatching.isPending}
          className="gap-2 shadow-subtle shrink-0"
        >
          {runMatching.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Zap className="w-4 h-4" />
          )}
          {runMatching.isPending ? "Running…" : "Run Matching"}
        </Button>
      </div>

      {/* ── Stats row ── */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          label="Total Assignments"
          value={total}
          icon={ClipboardList}
        />
        <StatCard
          label="Active Assignments"
          value={active}
          icon={Users}
          accent
        />
        <StatCard
          label="Completed This Week"
          value={completedThisWeek}
          icon={TrendingUp}
        />
      </div>

      {/* ── Assignments table ── */}
      <Card className="card-outline shadow-subtle">
        <CardHeader className="pb-3 border-b border-border">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            Assignment Log
            {total > 0 && (
              <Badge variant="secondary" className="ml-auto text-xs">
                {total}
              </Badge>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {loadingAssignments ? (
            <div className="p-6 space-y-3">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-12 w-full rounded-lg" />
              ))}
            </div>
          ) : sorted.length === 0 ? (
            <EmptyAssignments
              onRun={handleRunMatching}
              loading={runMatching.isPending}
            />
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent border-b border-border">
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[140px]">
                      Volunteer
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[160px]">
                      Task / Need
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[160px]">
                      Match Score
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Match Reason
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[120px]">
                      Date Assigned
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[100px]">
                      Status
                    </TableHead>
                    <TableHead className="text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[110px] text-right">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sorted.map((assignment, i) => (
                    <AssignmentRow
                      key={String(assignment.id)}
                      assignment={assignment}
                      index={i + 1}
                      volunteerName={
                        volunteerMap.get(String(assignment.volunteerId)) ??
                        "Unknown Volunteer"
                      }
                      taskTitle={
                        needMap.get(String(assignment.needId)) ?? "Unknown Task"
                      }
                      onComplete={handleComplete}
                      completing={
                        completeAssignment.isPending &&
                        completeAssignment.variables === assignment.id
                      }
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
