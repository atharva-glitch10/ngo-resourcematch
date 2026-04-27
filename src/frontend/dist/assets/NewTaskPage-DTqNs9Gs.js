import { u as useNavigate, r as reactExports, P as Priority, j as jsxRuntimeExports, L as Link, B as Button, h as cn } from "./index-B2Gm51uE.js";
import { g as useAddCommunityNeed, B as Badge } from "./useBackend-DmPVZ9Ij.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BccRyCJD.js";
import { I as Input } from "./input-euBShgFZ.js";
import { L as Label } from "./label-BTRKJjor.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BiM5YsML.js";
import { T as Textarea } from "./textarea-BnHYjMxF.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { A as ArrowLeft } from "./arrow-left-BaH2rYw6.js";
import { C as CircleCheck } from "./circle-check-DbrHv1O3.js";
import { C as CalendarDays } from "./calendar-days-4Zn5ftpN.js";
import "./chevron-up-Dxo-ek2m.js";
const PREDEFINED_SKILLS = [
  "Logistics",
  "Medical",
  "Education",
  "Coordination",
  "Counseling",
  "Data Entry",
  "Construction",
  "Translation"
];
const PRIORITY_OPTIONS = [
  {
    value: Priority.critical,
    label: "Critical",
    description: "Immediate life-affecting urgency",
    className: "text-destructive bg-destructive/10 border-destructive/30"
  },
  {
    value: Priority.high,
    label: "High",
    description: "Urgent, needs attention soon",
    className: "text-accent bg-accent/10 border-accent/30"
  },
  {
    value: Priority.medium,
    label: "Medium",
    description: "Important but not immediately urgent",
    className: "text-primary bg-primary/10 border-primary/30"
  },
  {
    value: Priority.low,
    label: "Low",
    description: "Can be addressed when resources allow",
    className: "text-muted-foreground bg-muted border-border"
  }
];
function FieldError({ message }) {
  if (!message) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "p",
    {
      "data-ocid": "new-task.field_error",
      className: "text-xs text-destructive mt-1",
      children: message
    }
  );
}
function NewTaskPage() {
  const navigate = useNavigate();
  const addMutation = useAddCommunityNeed();
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [priority, setPriority] = reactExports.useState("");
  const [selectedSkills, setSelectedSkills] = reactExports.useState([]);
  const [location, setLocation] = reactExports.useState("");
  const [deadline, setDeadline] = reactExports.useState("");
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  function validate() {
    const e = {};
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
  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  }
  function toggleSkill(skill) {
    setSelectedSkills(
      (prev) => prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const allTouched = {
      title: true,
      description: true,
      priority: true,
      location: true
    };
    setTouched(allTouched);
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    let deadlineBigint;
    if (deadline) {
      const ms = new Date(deadline).getTime();
      deadlineBigint = BigInt(ms) * 1000000n;
    }
    const input = {
      title: title.trim(),
      description: description.trim(),
      priority,
      requiredSkills: selectedSkills,
      location: location.trim(),
      ...deadlineBigint != null ? { deadline: deadlineBigint } : {}
    };
    addMutation.mutate(input, {
      onSuccess: () => {
        ue.success("Community need added successfully");
        navigate({ to: "/tasks" });
      },
      onError: () => {
        ue.error("Failed to add community need. Please try again.");
      }
    });
  }
  const selectedPriorityOption = PRIORITY_OPTIONS.find(
    (p) => p.value === priority
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "new-task.page", className: "space-y-6 max-w-2xl mx-auto", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tasks", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        "data-ocid": "new-task.cancel_button",
        className: "gap-2 text-muted-foreground hover:text-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
          "Back to Tasks"
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground", children: "Add Community Need" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Describe the resource need and how volunteers can help" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, noValidate: true, children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-outline", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground", children: "Need Details" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "title", className: "text-sm font-medium", children: [
              "Title ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "title",
                "data-ocid": "new-task.title.input",
                placeholder: "e.g., Food Distribution at Riverside Camp",
                value: title,
                onChange: (e) => setTitle(e.target.value),
                onBlur: () => handleBlur("title"),
                className: cn(
                  touched.title && errors.title && "border-destructive focus-visible:ring-destructive/30"
                ),
                "aria-invalid": touched.title && !!errors.title
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: touched.title ? errors.title : void 0 })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "description", className: "text-sm font-medium", children: [
              "Description ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "description",
                "data-ocid": "new-task.description.textarea",
                placeholder: "Describe the community need, what resources are required, and the expected impact...",
                value: description,
                onChange: (e) => setDescription(e.target.value),
                onBlur: () => handleBlur("description"),
                rows: 4,
                className: cn(
                  "resize-none",
                  touched.description && errors.description && "border-destructive focus-visible:ring-destructive/30"
                ),
                "aria-invalid": touched.description && !!errors.description
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldError,
              {
                message: touched.description ? errors.description : void 0
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "priority", className: "text-sm font-medium", children: [
              "Priority ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: priority,
                onValueChange: (val) => {
                  setPriority(val);
                  setTouched((prev) => ({ ...prev, priority: true }));
                  setErrors((prev) => ({ ...prev, priority: void 0 }));
                },
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectTrigger,
                    {
                      id: "priority",
                      "data-ocid": "new-task.priority.select",
                      className: cn(
                        touched.priority && errors.priority && "border-destructive"
                      ),
                      "aria-invalid": touched.priority && !!errors.priority,
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, { placeholder: "Select urgency level" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: PRIORITY_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      Badge,
                      {
                        variant: "outline",
                        className: cn("text-xs font-medium", opt.className),
                        children: opt.label
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: opt.description })
                  ] }) }, opt.value)) })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldError,
              {
                message: touched.priority ? errors.priority : void 0
              }
            ),
            selectedPriorityOption && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: selectedPriorityOption.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
              "Required Skills",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal ml-1", children: "(optional)" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "Select all skills that volunteers need to have for this task" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "new-task.skills.checkboxes",
                className: "flex flex-wrap gap-2 pt-1",
                children: PREDEFINED_SKILLS.map((skill) => {
                  const isSelected = selectedSkills.includes(skill);
                  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "button",
                    {
                      type: "button",
                      onClick: () => toggleSkill(skill),
                      "aria-pressed": isSelected,
                      className: cn(
                        "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-smooth",
                        isSelected ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                      ),
                      children: [
                        isSelected && /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" }),
                        skill
                      ]
                    },
                    skill
                  );
                })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "location", className: "text-sm font-medium", children: [
              "Location / Area ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "location",
                "data-ocid": "new-task.location.input",
                placeholder: "e.g., Riverside Refugee Camp, District 4",
                value: location,
                onChange: (e) => setLocation(e.target.value),
                onBlur: () => handleBlur("location"),
                className: cn(
                  touched.location && errors.location && "border-destructive focus-visible:ring-destructive/30"
                ),
                "aria-invalid": touched.location && !!errors.location
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FieldError,
              {
                message: touched.location ? errors.location : void 0
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "deadline",
                className: "text-sm font-medium flex items-center gap-1.5",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-4 w-4 text-muted-foreground" }),
                  "Deadline",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground font-normal", children: "(optional)" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "deadline",
                type: "date",
                "data-ocid": "new-task.deadline.input",
                value: deadline,
                onChange: (e) => setDeadline(e.target.value),
                min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                className: "w-full"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "When does this need to be addressed by?" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-end gap-3 pt-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tasks", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            "data-ocid": "new-task.cancel_link_button",
            children: "Cancel"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            "data-ocid": "new-task.submit_button",
            disabled: addMutation.isPending,
            className: "gap-2 min-w-32",
            children: addMutation.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  "data-ocid": "new-task.loading_state",
                  className: "h-4 w-4 rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground animate-spin"
                }
              ),
              "Saving…"
            ] }) : "Add Community Need"
          }
        )
      ] })
    ] })
  ] });
}
export {
  NewTaskPage as default
};
