import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAddVolunteer } from "@/hooks/useBackend";
import { cn } from "@/lib/utils";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  CheckSquare,
  Clock,
  Mail,
  MapPin,
  User,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const PREDEFINED_SKILLS = [
  "Medical Aid",
  "Teaching",
  "Construction",
  "Food Distribution",
  "Social Work",
  "IT Support",
  "Transportation",
  "Administration",
  "Counseling",
  "Logistics",
];

type FormErrors = {
  name?: string;
  contact?: string;
  availabilityHours?: string;
  location?: string;
  skills?: string;
};

function SkillToggle({
  skill,
  selected,
  onToggle,
}: {
  skill: string;
  selected: boolean;
  onToggle: (skill: string) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onToggle(skill)}
      className={cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-smooth cursor-pointer",
        selected
          ? "bg-primary text-primary-foreground border-primary shadow-subtle"
          : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground",
      )}
    >
      {selected && <CheckSquare className="w-3.5 h-3.5" />}
      {skill}
    </button>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return (
    <p
      className="text-destructive text-xs mt-1"
      data-ocid="new-volunteer.field_error"
    >
      {message}
    </p>
  );
}

export default function NewVolunteerPage() {
  const navigate = useNavigate();
  const addVolunteer = useAddVolunteer();

  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [availabilityHours, setAvailabilityHours] = useState("");
  const [location, setLocation] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill],
    );
    if (errors.skills) setErrors((e) => ({ ...e, skills: undefined }));
  };

  const validate = (): FormErrors => {
    const errs: FormErrors = {};
    if (!name.trim()) errs.name = "Full name is required.";
    if (!contact.trim()) {
      errs.contact = "Contact or email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) &&
      contact.trim().length < 6
    ) {
      errs.contact = "Enter a valid email address or phone number.";
    }
    const hours = Number(availabilityHours);
    if (!availabilityHours) {
      errs.availabilityHours = "Availability hours is required.";
    } else if (Number.isNaN(hours) || hours < 1 || hours > 168) {
      errs.availabilityHours = "Enter a number between 1 and 168.";
    }
    if (!location.trim()) errs.location = "Location or area is required.";
    return errs;
  };

  const handleBlur = (field: string) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const errs = validate();
    setErrors(errs);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setTouched({
      name: true,
      contact: true,
      availabilityHours: true,
      location: true,
    });

    if (Object.keys(errs).length > 0) {
      toast.error("Please fix the errors before submitting.");
      return;
    }

    addVolunteer.mutate(
      {
        name: name.trim(),
        contact: contact.trim(),
        availabilityHours: BigInt(Math.floor(Number(availabilityHours))),
        skills: selectedSkills,
        location: location.trim(),
      },
      {
        onSuccess: () => {
          toast.success(`${name.trim()} has been registered as a volunteer!`);
          navigate({ to: "/volunteers" });
        },
        onError: () => {
          toast.error("Failed to add volunteer. Please try again.");
        },
      },
    );
  };

  return (
    <div data-ocid="new-volunteer.page" className="max-w-2xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Button
          asChild
          variant="ghost"
          size="sm"
          data-ocid="new-volunteer.cancel_button"
          className="text-muted-foreground hover:text-foreground"
        >
          <Link to="/volunteers">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Back
          </Link>
        </Button>
      </div>

      <div>
        <h1 className="text-2xl font-display font-bold text-foreground">
          Register Volunteer
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Add a new volunteer to the network. Fields marked * are required.
        </p>
      </div>

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="card-outline p-6 space-y-6"
      >
        {/* Personal Info Section */}
        <div>
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
            <User className="w-4 h-4 text-primary" />
            Personal Information
          </h2>
          <div className="space-y-4">
            {/* Full Name */}
            <div>
              <Label htmlFor="name" className="text-sm font-medium">
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                data-ocid="new-volunteer.name.input"
                placeholder="e.g. Sarah Johnson"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onBlur={() => handleBlur("name")}
                className={cn(
                  "mt-1",
                  touched.name && errors.name ? "border-destructive" : "",
                )}
              />
              {touched.name && <FieldError message={errors.name} />}
            </div>

            {/* Contact / Email */}
            <div>
              <Label htmlFor="contact" className="text-sm font-medium">
                Contact / Email <span className="text-destructive">*</span>
              </Label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  id="contact"
                  data-ocid="new-volunteer.contact.input"
                  type="text"
                  placeholder="volunteer@example.org or +1 555-0123"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  onBlur={() => handleBlur("contact")}
                  className={cn(
                    "pl-9",
                    touched.contact && errors.contact
                      ? "border-destructive"
                      : "",
                  )}
                />
              </div>
              {touched.contact && <FieldError message={errors.contact} />}
            </div>
          </div>
        </div>

        <div className="border-t border-border" />

        {/* Deployment Info Section */}
        <div>
          <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-primary" />
            Deployment Details
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Availability Hours */}
            <div>
              <Label htmlFor="availability" className="text-sm font-medium">
                Availability <span className="text-destructive">*</span>
              </Label>
              <div className="relative mt-1">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  id="availability"
                  data-ocid="new-volunteer.availability.input"
                  type="number"
                  min={1}
                  max={168}
                  placeholder="Hours per week"
                  value={availabilityHours}
                  onChange={(e) => setAvailabilityHours(e.target.value)}
                  onBlur={() => handleBlur("availabilityHours")}
                  className={cn(
                    "pl-9",
                    touched.availabilityHours && errors.availabilityHours
                      ? "border-destructive"
                      : "",
                  )}
                />
              </div>
              {touched.availabilityHours && (
                <FieldError message={errors.availabilityHours} />
              )}
            </div>

            {/* Location */}
            <div>
              <Label htmlFor="location" className="text-sm font-medium">
                Location / Area <span className="text-destructive">*</span>
              </Label>
              <div className="relative mt-1">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                <Input
                  id="location"
                  data-ocid="new-volunteer.location.input"
                  placeholder="e.g. Seattle, WA or Remote"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  onBlur={() => handleBlur("location")}
                  className={cn(
                    "pl-9",
                    touched.location && errors.location
                      ? "border-destructive"
                      : "",
                  )}
                />
              </div>
              {touched.location && <FieldError message={errors.location} />}
            </div>
          </div>
        </div>

        <div className="border-t border-border" />

        {/* Skills Section */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-primary" />
              Skills &amp; Expertise
            </h2>
            {selectedSkills.length > 0 && (
              <Badge
                variant="outline"
                className="bg-primary/10 text-primary border-primary/20 text-xs"
              >
                {selectedSkills.length} selected
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-3">
            Select all skills that apply. These will be used for task matching.
          </p>
          <div
            data-ocid="new-volunteer.skills.select"
            className="flex flex-wrap gap-2"
          >
            {PREDEFINED_SKILLS.map((skill) => (
              <SkillToggle
                key={skill}
                skill={skill}
                selected={selectedSkills.includes(skill)}
                onToggle={toggleSkill}
              />
            ))}
          </div>
          {errors.skills && <FieldError message={errors.skills} />}
        </div>

        <div className="border-t border-border" />

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <Button
            type="button"
            variant="outline"
            asChild
            data-ocid="new-volunteer.cancel_button"
            className="sm:flex-none"
          >
            <Link to="/volunteers">Cancel</Link>
          </Button>
          <Button
            type="submit"
            data-ocid="new-volunteer.submit_button"
            disabled={addVolunteer.isPending}
            className="sm:flex-1"
          >
            {addVolunteer.isPending ? (
              <span data-ocid="new-volunteer.loading_state">Registering…</span>
            ) : (
              "Register Volunteer"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
