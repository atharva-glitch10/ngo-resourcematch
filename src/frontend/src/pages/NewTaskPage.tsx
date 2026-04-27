import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useAddCommunityNeed } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import type { CommunityNeedInput } from "@/types";
import { Priority } from "@/types";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, CalendarDays, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PREDEFINED_SKILLS = [
  "Logistics",
  "Medical",
  "Education",
  "Coordination",
  "Counseling",
  "Data Entry",
  "Construction",
  "Translation",
];

const PRIORITY_OPTIONS: {
  value: Priority;
  label: string;
  description: string;
  className: string;
}[] = [
  {
    value: Priority.critical,
    label: "Critical",
    description: "Immediate life-affecting urgency",
    className: "text-destructive bg-destructive/10 border-destructive/30",
  },
  {
    value: Priority.high,
    label: "High",
    description: "Urgent, needs attention soon",
    className: "text-accent bg-accent/10 border-accent/30",
  },
  {
    value: Priority.medium,
    label: "Medium",
    description: "Important but not immediately urgent",
    className: "text-primary bg-primary/10 border-primary/30",
  },
  {
    value: Priority.low,
    label: "Low",
    description: "Can be addressed when resources allow",
    className: "text-muted-foreground bg-muted border-border",
  },
];

interface FormErrors {
  title?: string;
  description?: string;
  priority?: string;
  location?: string;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      data-ocid="new-task.field_error"
      className="text-xs text-destructive mt-1"
    >
      {message}
    </p>
  );
}

export default function NewTaskPage() {
  const navigate = useNavigate();
  const addMutation = useAddCommunityNeed();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority | "">("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [location, setLocation] = useState("");
  const [deadline, setDeadline] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  function validate(): FormErrors {
    const e: FormErrors = {};
    if (!title.trim()) e.title = "Title is required";
    else if (title.trim().length < 3)
      e.title = "Title must be at least 3 characters";
    if (!description.trim()) e.description = "Description is required";
    else if (description.trim().length < 10)
      e.description = "Description must be at least 10 characters";
    if (!priority) e.priority = "Please select a priority level";
    if (!location.trim()) e.location = "Location is required";
    return e;
  }

  function handleBlur(field: string) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  }

  function toggleSkill(skill: string) {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const allTouched = {
      title: true,
      description: true,
      priority: true,
      location: true,
    };
    setTouched(allTouched);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    // Build deadline as nanosecond bigint or undefined
    let deadlineBigint: bigint | undefined;
    if (deadline) {
      const ms = new Date(deadline).getTime();
      deadlineBigint = BigInt(ms) * 1_000_000n;
    }

    const input: CommunityNeedInput = {
      title: title.trim(),
      description: description.trim(),
      priority: priority as Priority,
      requiredSkills: selectedSkills,
      location: location.trim(),
      ...(deadlineBigint != null ? { deadline: deadlineBigint } : {}),
    };

    addMutation.mutate(input, {
      onSuccess: () => {
        toast.success("Community need added successfully");
        navigate({ to: "/tasks" });
      },
      onError: () => {
        toast.error("Failed to add community need. Please try again.");
      },
    });
  }

  const selectedPriorityOption = PRIORITY_OPTIONS.find(
    (p) => p.value === priority,
  );

  return (
    <div data-ocid="new-task.page" className="space-y-6 max-w-2xl mx-auto">
      {/* Back nav */}
      <div className="flex items-center gap-3">
        <Link to="/tasks">
          <Button
            variant="ghost"
            size="sm"
            data-ocid="new-task.cancel_button"
            className="gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Tasks
          </Button>
        </Link>
      </div>

      {/* Page header */}
      <div>
        <h2 className="text-2xl font-bold text-foreground">
          Add Community Need
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Describe the resource need and how volunteers can help
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <Card className="card-outline">
          <CardHeader className="pb-4">
            <CardTitle className="text-base font-semibold text-foreground">
              Need Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {/* Title */}
            <div className="space-y-1.5">
              <Label htmlFor="title" className="text-sm font-medium">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                data-ocid="new-task.title.input"
                placeholder="e.g., Food Distribution at Riverside Camp"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={() => handleBlur("title")}
                className={cn(
                  touched.title &&
                    errors.title &&
                    "border-destructive focus-visible:ring-destructive/30",
                )}
                aria-invalid={touched.title && !!errors.title}
              />
              <FieldError message={touched.title ? errors.title : undefined} />
            </div>

            {/* Description */}
            <div className="space-y-1.5">
              <Label htmlFor="description" className="text-sm font-medium">
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="description"
                data-ocid="new-task.description.textarea"
                placeholder="Describe the community need, what resources are required, and the expected impact..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                onBlur={() => handleBlur("description")}
                rows={4}
                className={cn(
                  "resize-none",
                  touched.description &&
                    errors.description &&
                    "border-destructive focus-visible:ring-destructive/30",
                )}
                aria-invalid={touched.description && !!errors.description}
              />
              <FieldError
                message={touched.description ? errors.description : undefined}
              />
            </div>

            {/* Priority */}
            <div className="space-y-1.5">
              <Label htmlFor="priority" className="text-sm font-medium">
                Priority <span className="text-destructive">*</span>
              </Label>
              <Select
                value={priority}
                onValueChange={(val) => {
                  setPriority(val as Priority);
                  setTouched((prev) => ({ ...prev, priority: true }));
                  setErrors((prev) => ({ ...prev, priority: undefined }));
                }}
              >
                <SelectTrigger
                  id="priority"
                  data-ocid="new-task.priority.select"
                  className={cn(
                    touched.priority && errors.priority && "border-destructive",
                  )}
                  aria-invalid={touched.priority && !!errors.priority}
                >
                  <SelectValue placeholder="Select urgency level" />
                </SelectTrigger>
                <SelectContent>
                  {PRIORITY_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      <div className="flex items-center gap-2">
                        <Badge
                          variant="outline"
                          className={cn("text-xs font-medium", opt.className)}
                        >
                          {opt.label}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {opt.description}
                        </span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldError
                message={touched.priority ? errors.priority : undefined}
              />
              {selectedPriorityOption && (
                <p className="text-xs text-muted-foreground mt-1">
                  {selectedPriorityOption.description}
                </p>
              )}
            </div>

            {/* Required Skills */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">
                Required Skills
                <span className="text-muted-foreground font-normal ml-1">
                  (optional)
                </span>
              </Label>
              <p className="text-xs text-muted-foreground">
                Select all skills that volunteers need to have for this task
              </p>
              <div
                data-ocid="new-task.skills.checkboxes"
                className="flex flex-wrap gap-2 pt-1"
              >
                {PREDEFINED_SKILLS.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-smooth",
                        isSelected
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground",
                      )}
                    >
                      {isSelected && <CheckCircle2 className="h-3.5 w-3.5" />}
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Location */}
            <div className="space-y-1.5">
              <Label htmlFor="location" className="text-sm font-medium">
                Location / Area <span className="text-destructive">*</span>
              </Label>
              <Input
                id="location"
                data-ocid="new-task.location.input"
                placeholder="e.g., Riverside Refugee Camp, District 4"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onBlur={() => handleBlur("location")}
                className={cn(
                  touched.location &&
                    errors.location &&
                    "border-destructive focus-visible:ring-destructive/30",
                )}
                aria-invalid={touched.location && !!errors.location}
              />
              <FieldError
                message={touched.location ? errors.location : undefined}
              />
            </div>

            {/* Deadline */}
            <div className="space-y-1.5">
              <Label
                htmlFor="deadline"
                className="text-sm font-medium flex items-center gap-1.5"
              >
                <CalendarDays className="h-4 w-4 text-muted-foreground" />
                Deadline
                <span className="text-muted-foreground font-normal">
                  (optional)
                </span>
              </Label>
              <Input
                id="deadline"
                type="date"
                data-ocid="new-task.deadline.input"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
                min={new Date().toISOString().split("T")[0]}
                className="w-full"
              />
              <p className="text-xs text-muted-foreground">
                When does this need to be addressed by?
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Form actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <Link to="/tasks">
            <Button
              type="button"
              variant="outline"
              data-ocid="new-task.cancel_link_button"
            >
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            data-ocid="new-task.submit_button"
            disabled={addMutation.isPending}
            className="gap-2 min-w-32"
          >
            {addMutation.isPending ? (
              <>
                <span
                  data-ocid="new-task.loading_state"
                  className="h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin"
                />
                Saving…
              </>
            ) : (
              "Add Community Need"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
