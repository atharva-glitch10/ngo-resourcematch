import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { useCommunityNeeds, useDeleteCommunityNeed } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import {
  formatDate,
  formatNeedStatus,
  formatPriority,
  getSkillBadgeColor,
} from "@/lib/utils";
import type { CommunityNeed } from "@/types";
import { NeedStatus, Priority } from "@/types";
import { Link } from "@tanstack/react-router";
import {
  AlertTriangle,
  CalendarDays,
  ClipboardList,
  MapPin,
  Plus,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

type FilterTab = "all" | "open" | "assigned" | "completed";

const PRIORITY_ORDER: Record<Priority, number> = {
  [Priority.critical]: 0,
  [Priority.high]: 1,
  [Priority.medium]: 2,
  [Priority.low]: 3,
};

function sortNeeds(needs: CommunityNeed[]): CommunityNeed[] {
  return [...needs].sort((a, b) => {
    const pa = PRIORITY_ORDER[a.priority] ?? 99;
    const pb = PRIORITY_ORDER[b.priority] ?? 99;
    if (pa !== pb) return pa - pb;
    // Sort by deadline ascending (no deadline = last)
    const da =
      a.deadline != null ? Number(a.deadline) : Number.MAX_SAFE_INTEGER;
    const db =
      b.deadline != null ? Number(b.deadline) : Number.MAX_SAFE_INTEGER;
    return da - db;
  });
}

function NeedCardSkeleton() {
  return (
    <Card className="card-outline">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <Skeleton className="h-5 w-48" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
        <div className="flex gap-2">
          <Skeleton className="h-5 w-20 rounded-full" />
          <Skeleton className="h-5 w-20 rounded-full" />
        </div>
        <div className="flex gap-4">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-4 w-24" />
        </div>
      </CardContent>
    </Card>
  );
}

interface NeedCardProps {
  need: CommunityNeed;
  index: number;
}

function NeedCard({ need, index }: NeedCardProps) {
  const deleteMutation = useDeleteCommunityNeed();
  const priority = formatPriority(need.priority);
  const status = formatNeedStatus(need.status);
  const isOpen = need.status === NeedStatus.open;

  const handleDelete = () => {
    deleteMutation.mutate(need.id, {
      onSuccess: () => toast.success("Community need deleted"),
      onError: () => toast.error("Failed to delete need"),
    });
  };

  // Subtle left-border accent per priority
  const priorityBorder: Record<Priority, string> = {
    [Priority.critical]: "border-l-4 border-l-destructive",
    [Priority.high]: "border-l-4 border-l-accent",
    [Priority.medium]: "border-l-4 border-l-primary",
    [Priority.low]: "border-l-4 border-l-border",
  };

  return (
    <Card
      data-ocid={`tasks.item.${index}`}
      className={cn(
        "card-outline transition-smooth hover:shadow-elevated group",
        priorityBorder[need.priority],
      )}
    >
      <CardContent className="p-4">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-2">
          <h3 className="text-sm font-semibold text-foreground leading-snug line-clamp-1 flex-1 min-w-0">
            {need.title}
          </h3>
          <div className="flex items-center gap-2 shrink-0">
            <Badge
              variant="outline"
              data-ocid={`tasks.priority_badge.${index}`}
              className={cn("text-xs font-medium", priority.className)}
            >
              {priority.label}
            </Badge>
            <Badge
              variant="outline"
              data-ocid={`tasks.status_badge.${index}`}
              className={cn("text-xs font-medium", status.className)}
            >
              {status.label}
            </Badge>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
          {need.description}
        </p>

        {/* Skills */}
        {need.requiredSkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {need.requiredSkills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className={cn("text-xs px-2 py-0", getSkillBadgeColor(skill))}
              >
                {skill}
              </Badge>
            ))}
          </div>
        )}

        {/* Meta row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-xs text-muted-foreground min-w-0">
            <span className="flex items-center gap-1 truncate">
              <MapPin className="h-3 w-3 shrink-0" />
              <span className="truncate">{need.location}</span>
            </span>
            {need.deadline != null && (
              <span className="flex items-center gap-1 shrink-0">
                <CalendarDays className="h-3 w-3" />
                {formatDate(need.deadline)}
              </span>
            )}
          </div>

          {isOpen && (
            <Button
              variant="ghost"
              size="icon"
              data-ocid={`tasks.delete_button.${index}`}
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              aria-label="Delete community need"
              className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth opacity-0 group-hover:opacity-100 shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

export default function TasksPage() {
  const { data: needs = [], isLoading } = useCommunityNeeds();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const tabs: { value: FilterTab; label: string }[] = [
    { value: "all", label: "All" },
    { value: "open", label: "Open" },
    { value: "assigned", label: "Assigned" },
    { value: "completed", label: "Completed" },
  ];

  const filtered = needs.filter((n) => {
    if (activeTab === "all") return true;
    return n.status === activeTab;
  });

  const sorted = sortNeeds(filtered);

  const counts: Record<FilterTab, number> = {
    all: needs.length,
    open: needs.filter((n) => n.status === NeedStatus.open).length,
    assigned: needs.filter((n) => n.status === NeedStatus.assigned).length,
    completed: needs.filter((n) => n.status === NeedStatus.completed).length,
  };

  return (
    <div data-ocid="tasks.page" className="space-y-6">
      {/* Page header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground">
            Community Needs
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track and manage open resource needs across communities
          </p>
        </div>
        <Link to="/tasks/new">
          <Button data-ocid="tasks.add_button" className="gap-2 shrink-0">
            <Plus className="h-4 w-4" />
            Add Community Need
          </Button>
        </Link>
      </div>

      {/* Filter tabs */}
      <div
        data-ocid="tasks.filter.tab"
        className="flex items-center gap-1 border-b border-border"
        role="tablist"
      >
        {tabs.map((tab) => (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              "relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-smooth",
              activeTab === tab.value
                ? "text-primary after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-primary"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
            <span
              className={cn(
                "text-xs rounded-full px-1.5 py-0.5 font-mono",
                activeTab === tab.value
                  ? "bg-primary/15 text-primary"
                  : "bg-muted text-muted-foreground",
              )}
            >
              {counts[tab.value]}
            </span>
          </button>
        ))}
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <NeedCardSkeleton key={i} />
          ))}
        </div>
      ) : sorted.length === 0 ? (
        <div
          data-ocid="tasks.empty_state"
          className="flex flex-col items-center justify-center py-20 text-center"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4">
            <ClipboardList className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="text-base font-semibold text-foreground mb-1">
            {activeTab === "all"
              ? "No community needs yet"
              : `No ${activeTab} needs`}
          </h3>
          <p className="text-sm text-muted-foreground max-w-xs mb-6">
            {activeTab === "all"
              ? "Start by adding the first community need to track what resources are required."
              : `There are currently no ${activeTab} community needs.`}
          </p>
          {activeTab === "all" && (
            <Link to="/tasks/new">
              <Button data-ocid="tasks.empty_add_button" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Community Need
              </Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {sorted.map((need, idx) => (
            <NeedCard key={String(need.id)} need={need} index={idx + 1} />
          ))}
        </div>
      )}

      {/* Priority legend */}
      {!isLoading && sorted.length > 0 && (
        <div className="flex items-center gap-4 pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground font-medium flex items-center gap-1">
            <AlertTriangle className="h-3 w-3" />
            Priority:
          </span>
          {[
            {
              label: "Critical",
              cls: "bg-destructive/15 text-destructive border-destructive/30",
            },
            { label: "High", cls: "bg-accent/15 text-accent border-accent/30" },
            {
              label: "Medium",
              cls: "bg-primary/15 text-primary border-primary/30",
            },
            {
              label: "Low",
              cls: "bg-muted text-muted-foreground border-border",
            },
          ].map(({ label, cls }) => (
            <Badge key={label} variant="outline" className={cn("text-xs", cls)}>
              {label}
            </Badge>
          ))}
        </div>
      )}
    </div>
  );
}
