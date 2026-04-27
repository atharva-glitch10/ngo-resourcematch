import { b as createLucideIcon, u as useNavigate, r as reactExports, j as jsxRuntimeExports, B as Button, L as Link, h as cn } from "./index-B2Gm51uE.js";
import { e as useAddVolunteer, B as Badge } from "./useBackend-DmPVZ9Ij.js";
import { I as Input } from "./input-euBShgFZ.js";
import { L as Label } from "./label-BTRKJjor.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { A as ArrowLeft } from "./arrow-left-BaH2rYw6.js";
import { M as Mail, C as Clock } from "./mail-ktPHWRK5.js";
import { M as MapPin } from "./map-pin-BFI7X80J.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
  ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }]
];
const Briefcase = createLucideIcon("briefcase", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 10.5V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h12.5", key: "1uzm8b" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
];
const SquareCheckBig = createLucideIcon("square-check-big", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
  ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }]
];
const User = createLucideIcon("user", __iconNode);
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
  "Logistics"
];
function SkillToggle({
  skill,
  selected,
  onToggle
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => onToggle(skill),
      className: cn(
        "flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-sm font-medium transition-smooth cursor-pointer",
        selected ? "bg-primary text-primary-foreground border-primary shadow-subtle" : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
      ),
      children: [
        selected && /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "w-3.5 h-3.5" }),
        skill
      ]
    }
  );
}
function FieldError({ message }) {
  if (!message) return null;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "p",
    {
      className: "text-destructive text-xs mt-1",
      "data-ocid": "new-volunteer.field_error",
      children: message
    }
  );
}
function NewVolunteerPage() {
  const navigate = useNavigate();
  const addVolunteer = useAddVolunteer();
  const [name, setName] = reactExports.useState("");
  const [contact, setContact] = reactExports.useState("");
  const [availabilityHours, setAvailabilityHours] = reactExports.useState("");
  const [location, setLocation] = reactExports.useState("");
  const [selectedSkills, setSelectedSkills] = reactExports.useState([]);
  const [errors, setErrors] = reactExports.useState({});
  const [touched, setTouched] = reactExports.useState({});
  const toggleSkill = (skill) => {
    setSelectedSkills(
      (prev) => prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
    if (errors.skills) setErrors((e) => ({ ...e, skills: void 0 }));
  };
  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = "Full name is required.";
    if (!contact.trim()) {
      errs.contact = "Contact or email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) && contact.trim().length < 6) {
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
  const handleBlur = (field) => {
    setTouched((t) => ({ ...t, [field]: true }));
    const errs = validate();
    setErrors(errs);
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setTouched({
      name: true,
      contact: true,
      availabilityHours: true,
      location: true
    });
    if (Object.keys(errs).length > 0) {
      ue.error("Please fix the errors before submitting.");
      return;
    }
    addVolunteer.mutate(
      {
        name: name.trim(),
        contact: contact.trim(),
        availabilityHours: BigInt(Math.floor(Number(availabilityHours))),
        skills: selectedSkills,
        location: location.trim()
      },
      {
        onSuccess: () => {
          ue.success(`${name.trim()} has been registered as a volunteer!`);
          navigate({ to: "/volunteers" });
        },
        onError: () => {
          ue.error("Failed to add volunteer. Please try again.");
        }
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "new-volunteer.page", className: "max-w-2xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        asChild: true,
        variant: "ghost",
        size: "sm",
        "data-ocid": "new-volunteer.cancel_button",
        className: "text-muted-foreground hover:text-foreground",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/volunteers", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4 mr-1" }),
          "Back"
        ] })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Register Volunteer" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "Add a new volunteer to the network. Fields marked * are required." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "form",
      {
        onSubmit: handleSubmit,
        noValidate: true,
        className: "card-outline p-6 space-y-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "w-4 h-4 text-primary" }),
              "Personal Information"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "name", className: "text-sm font-medium", children: [
                  "Full Name ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Input,
                  {
                    id: "name",
                    "data-ocid": "new-volunteer.name.input",
                    placeholder: "e.g. Sarah Johnson",
                    value: name,
                    onChange: (e) => setName(e.target.value),
                    onBlur: () => handleBlur("name"),
                    className: cn(
                      "mt-1",
                      touched.name && errors.name ? "border-destructive" : ""
                    )
                  }
                ),
                touched.name && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: errors.name })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "contact", className: "text-sm font-medium", children: [
                  "Contact / Email ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "contact",
                      "data-ocid": "new-volunteer.contact.input",
                      type: "text",
                      placeholder: "volunteer@example.org or +1 555-0123",
                      value: contact,
                      onChange: (e) => setContact(e.target.value),
                      onBlur: () => handleBlur("contact"),
                      className: cn(
                        "pl-9",
                        touched.contact && errors.contact ? "border-destructive" : ""
                      )
                    }
                  )
                ] }),
                touched.contact && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: errors.contact })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide mb-4 flex items-center gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Briefcase, { className: "w-4 h-4 text-primary" }),
              "Deployment Details"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "availability", className: "text-sm font-medium", children: [
                  "Availability ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "availability",
                      "data-ocid": "new-volunteer.availability.input",
                      type: "number",
                      min: 1,
                      max: 168,
                      placeholder: "Hours per week",
                      value: availabilityHours,
                      onChange: (e) => setAvailabilityHours(e.target.value),
                      onBlur: () => handleBlur("availabilityHours"),
                      className: cn(
                        "pl-9",
                        touched.availabilityHours && errors.availabilityHours ? "border-destructive" : ""
                      )
                    }
                  )
                ] }),
                touched.availabilityHours && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: errors.availabilityHours })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "location", className: "text-sm font-medium", children: [
                  "Location / Area ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mt-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Input,
                    {
                      id: "location",
                      "data-ocid": "new-volunteer.location.input",
                      placeholder: "e.g. Seattle, WA or Remote",
                      value: location,
                      onChange: (e) => setLocation(e.target.value),
                      onBlur: () => handleBlur("location"),
                      className: cn(
                        "pl-9",
                        touched.location && errors.location ? "border-destructive" : ""
                      )
                    }
                  )
                ] }),
                touched.location && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: errors.location })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "text-sm font-semibold text-foreground uppercase tracking-wide flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(SquareCheckBig, { className: "w-4 h-4 text-primary" }),
                "Skills & Expertise"
              ] }),
              selectedSkills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Badge,
                {
                  variant: "outline",
                  className: "bg-primary/10 text-primary border-primary/20 text-xs",
                  children: [
                    selectedSkills.length,
                    " selected"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-3", children: "Select all skills that apply. These will be used for task matching." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "new-volunteer.skills.select",
                className: "flex flex-wrap gap-2",
                children: PREDEFINED_SKILLS.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SkillToggle,
                  {
                    skill,
                    selected: selectedSkills.includes(skill),
                    onToggle: toggleSkill
                  },
                  skill
                ))
              }
            ),
            errors.skills && /* @__PURE__ */ jsxRuntimeExports.jsx(FieldError, { message: errors.skills })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "button",
                variant: "outline",
                asChild: true,
                "data-ocid": "new-volunteer.cancel_button",
                className: "sm:flex-none",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/volunteers", children: "Cancel" })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                type: "submit",
                "data-ocid": "new-volunteer.submit_button",
                disabled: addVolunteer.isPending,
                className: "sm:flex-1",
                children: addVolunteer.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "data-ocid": "new-volunteer.loading_state", children: "Registering…" }) : "Register Volunteer"
              }
            )
          ] })
        ]
      }
    )
  ] });
}
export {
  NewVolunteerPage as default
};
