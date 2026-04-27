import type { ClassValue } from "clsx";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import {
  AssignmentStatus,
  NeedStatus,
  Priority,
  VolunteerStatus,
} from "../types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatPriority(priority: Priority): {
  label: string;
  className: string;
} {
  switch (priority) {
    case Priority.critical:
      return {
        label: "Critical",
        className: "bg-destructive/15 text-destructive border-destructive/30",
      };
    case Priority.high:
      return {
        label: "High",
        className: "bg-accent/15 text-accent border-accent/30",
      };
    case Priority.medium:
      return {
        label: "Medium",
        className: "bg-primary/15 text-primary border-primary/30",
      };
    case Priority.low:
      return {
        label: "Low",
        className: "bg-muted text-muted-foreground border-border",
      };
    default:
      return {
        label: "Unknown",
        className: "bg-muted text-muted-foreground border-border",
      };
  }
}

export function formatNeedStatus(status: NeedStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case NeedStatus.open:
      return {
        label: "Open",
        className: "bg-primary/15 text-primary border-primary/30",
      };
    case NeedStatus.assigned:
      return {
        label: "Assigned",
        className: "bg-accent/15 text-accent border-accent/30",
      };
    case NeedStatus.completed:
      return {
        label: "Completed",
        className: "bg-muted text-muted-foreground border-border",
      };
    default:
      return {
        label: "Unknown",
        className: "bg-muted text-muted-foreground border-border",
      };
  }
}

export function formatVolunteerStatus(status: VolunteerStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case VolunteerStatus.active:
      return {
        label: "Active",
        className: "bg-primary/15 text-primary border-primary/30",
      };
    case VolunteerStatus.inactive:
      return {
        label: "Inactive",
        className: "bg-muted text-muted-foreground border-border",
      };
    default:
      return {
        label: "Unknown",
        className: "bg-muted text-muted-foreground border-border",
      };
  }
}

export function formatAssignmentStatus(status: AssignmentStatus): {
  label: string;
  className: string;
} {
  switch (status) {
    case AssignmentStatus.active:
      return {
        label: "Active",
        className: "bg-accent/15 text-accent border-accent/30",
      };
    case AssignmentStatus.completed:
      return {
        label: "Completed",
        className: "bg-muted text-muted-foreground border-border",
      };
    default:
      return {
        label: "Unknown",
        className: "bg-muted text-muted-foreground border-border",
      };
  }
}

export function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  const date = new Date(ms);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function formatRelativeDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  const now = Date.now();
  const diff = now - ms;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  return formatDate(timestamp);
}

const SKILL_COLORS: Record<string, string> = {
  logistics: "bg-primary/10 text-primary border-primary/20",
  medical: "bg-destructive/10 text-destructive border-destructive/20",
  education: "bg-accent/10 text-accent border-accent/20",
  coordination: "bg-secondary/30 text-secondary-foreground border-secondary/20",
  counseling: "bg-chart-3/10 text-foreground border-chart-3/20",
  "data entry": "bg-muted text-muted-foreground border-border",
  construction: "bg-chart-5/10 text-foreground border-chart-5/20",
  translation: "bg-chart-4/10 text-foreground border-chart-4/20",
};

export function getSkillBadgeColor(skill: string): string {
  const key = skill.toLowerCase();
  return SKILL_COLORS[key] ?? "bg-muted text-muted-foreground border-border";
}

export function calcMatchScoreColor(score: bigint): string {
  const n = Number(score);
  if (n >= 80) return "text-primary font-semibold";
  if (n >= 60) return "text-accent font-semibold";
  if (n >= 40) return "text-muted-foreground";
  return "text-destructive";
}

export function formatMatchScore(score: bigint): string {
  return `${Number(score)}%`;
}

export function truncatePrincipal(principal: string): string {
  if (principal.length <= 12) return principal;
  return `${principal.slice(0, 6)}...${principal.slice(-4)}`;
}
