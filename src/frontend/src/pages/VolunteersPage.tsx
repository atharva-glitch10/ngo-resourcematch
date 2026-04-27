import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useUpdateVolunteerStatus, useVolunteers } from "@/hooks/useBackend";
import { formatVolunteerStatus, getSkillBadgeColor } from "@/lib/utils";
import { VolunteerStatus } from "@/types";
import type { Volunteer } from "@/types";
import { Link } from "@tanstack/react-router";
import { Clock, Mail, MapPin, Search, UserPlus, Users } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const FILTER_OPTIONS = [
  { value: "all", label: "All Volunteers" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" },
];

function VolunteerSkeleton() {
  return (
    <div className="card-outline p-5 space-y-3">
      <div className="flex items-start justify-between">
        <div className="space-y-2">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-4 w-48" />
        </div>
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <div className="flex gap-2">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-24 rounded-full" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="h-4 w-20" />
      </div>
    </div>
  );
}

function VolunteerCard({
  volunteer,
  index,
}: { volunteer: Volunteer; index: number }) {
  const toggleStatus = useUpdateVolunteerStatus();
  const statusInfo = formatVolunteerStatus(volunteer.status);
  const isActive = volunteer.status === VolunteerStatus.active;

  const handleToggle = () => {
    const newStatus = isActive
      ? VolunteerStatus.inactive
      : VolunteerStatus.active;
    toggleStatus.mutate(
      { id: volunteer.id, status: newStatus },
      {
        onSuccess: () => {
          toast.success(
            `${volunteer.name} marked as ${isActive ? "inactive" : "active"}`,
          );
        },
        onError: () => {
          toast.error("Failed to update volunteer status");
        },
      },
    );
  };

  return (
    <div
      data-ocid={`volunteers.item.${index}`}
      className="card-outline p-5 hover:shadow-elevated transition-smooth group"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        {/* Avatar + Info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
            <span className="text-primary font-semibold text-sm">
              {volunteer.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-foreground truncate">
              {volunteer.name}
            </p>
            <div className="flex items-center gap-1 text-muted-foreground text-sm">
              <Mail className="w-3.5 h-3.5 shrink-0" />
              <span className="truncate">{volunteer.contact}</span>
            </div>
          </div>
        </div>

        {/* Status Badge */}
        <Badge
          variant="outline"
          className={`${statusInfo.className} shrink-0 text-xs font-medium`}
        >
          {statusInfo.label}
        </Badge>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {volunteer.skills.length > 0 ? (
          volunteer.skills.map((skill) => (
            <Badge
              key={skill}
              variant="outline"
              className={`${getSkillBadgeColor(skill)} text-xs`}
            >
              {skill}
            </Badge>
          ))
        ) : (
          <span className="text-xs text-muted-foreground italic">
            No skills listed
          </span>
        )}
      </div>

      {/* Meta Row */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
        <div className="flex items-center gap-1">
          <Clock className="w-3.5 h-3.5" />
          <span>{Number(volunteer.availabilityHours)}h/week</span>
        </div>
        <div className="flex items-center gap-1 min-w-0">
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate">{volunteer.location || "—"}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-3 border-t border-border">
        <Button
          size="sm"
          variant="outline"
          data-ocid={`volunteers.edit_button.${index}`}
          className="flex-1 text-xs h-8 opacity-50 cursor-not-allowed"
          disabled
          title="Edit volunteer (coming soon)"
        >
          Edit
        </Button>
        <Button
          size="sm"
          variant={isActive ? "outline" : "default"}
          data-ocid={`volunteers.toggle.${index}`}
          onClick={handleToggle}
          disabled={toggleStatus.isPending}
          className={`flex-1 text-xs h-8 ${isActive ? "text-muted-foreground hover:text-destructive hover:border-destructive/40" : ""}`}
        >
          {toggleStatus.isPending
            ? "Updating…"
            : isActive
              ? "Deactivate"
              : "Activate"}
        </Button>
      </div>
    </div>
  );
}

export default function VolunteersPage() {
  const { data: volunteers = [], isLoading } = useVolunteers();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const filtered = volunteers.filter((v) => {
    const matchesSearch =
      v.name.toLowerCase().includes(search.toLowerCase()) ||
      v.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter =
      filter === "all" ||
      (filter === "active" && v.status === VolunteerStatus.active) ||
      (filter === "inactive" && v.status === VolunteerStatus.inactive);
    return matchesSearch && matchesFilter;
  });

  const activeCount = volunteers.filter(
    (v) => v.status === VolunteerStatus.active,
  ).length;

  return (
    <div data-ocid="volunteers.page" className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">
            Volunteers
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            {volunteers.length} registered · {activeCount} active
          </p>
        </div>
        <Button asChild data-ocid="volunteers.add_button" className="shrink-0">
          <Link to="/volunteers/new">
            <UserPlus className="w-4 h-4 mr-2" />
            Add Volunteer
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
          <Input
            data-ocid="volunteers.search_input"
            placeholder="Search by name or skill…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger
            data-ocid="volunteers.filter.tab"
            className="w-full sm:w-44"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {FILTER_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
            <VolunteerSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          data-ocid="volunteers.empty_state"
          className="flex flex-col items-center justify-center py-20 px-6 text-center card-outline"
        >
          <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
            <Users className="w-8 h-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground text-lg mb-1">
            {search || filter !== "all"
              ? "No matches found"
              : "No volunteers yet"}
          </h3>
          <p className="text-muted-foreground text-sm mb-6 max-w-xs">
            {search || filter !== "all"
              ? "Try adjusting your search or filter to find what you're looking for."
              : "Start building your volunteer network by registering the first volunteer."}
          </p>
          {!search && filter === "all" && (
            <Button asChild data-ocid="volunteers.empty_add_button">
              <Link to="/volunteers/new">
                <UserPlus className="w-4 h-4 mr-2" />
                Add First Volunteer
              </Link>
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((v, i) => (
            <VolunteerCard key={v.id.toString()} volunteer={v} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
