import { b as createLucideIcon, r as reactExports, V as VolunteerStatus, j as jsxRuntimeExports, B as Button, L as Link, U as Users, S as Skeleton, d as formatVolunteerStatus, e as getSkillBadgeColor } from "./index-B2Gm51uE.js";
import { a as useVolunteers, d as useUpdateVolunteerStatus, B as Badge } from "./useBackend-DmPVZ9Ij.js";
import { I as Input } from "./input-euBShgFZ.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BiM5YsML.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { M as Mail, C as Clock } from "./mail-ktPHWRK5.js";
import { M as MapPin } from "./map-pin-BFI7X80J.js";
import "./chevron-up-Dxo-ek2m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
  ["line", { x1: "19", x2: "19", y1: "8", y2: "14", key: "1bvyxn" }],
  ["line", { x1: "22", x2: "16", y1: "11", y2: "11", key: "1shjgl" }]
];
const UserPlus = createLucideIcon("user-plus", __iconNode);
const FILTER_OPTIONS = [
  { value: "all", label: "All Volunteers" },
  { value: "active", label: "Active" },
  { value: "inactive", label: "Inactive" }
];
function VolunteerSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "card-outline p-5 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-36" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
    ] })
  ] });
}
function VolunteerCard({
  volunteer,
  index
}) {
  const toggleStatus = useUpdateVolunteerStatus();
  const statusInfo = formatVolunteerStatus(volunteer.status);
  const isActive = volunteer.status === VolunteerStatus.active;
  const handleToggle = () => {
    const newStatus = isActive ? VolunteerStatus.inactive : VolunteerStatus.active;
    toggleStatus.mutate(
      { id: volunteer.id, status: newStatus },
      {
        onSuccess: () => {
          ue.success(
            `${volunteer.name} marked as ${isActive ? "inactive" : "active"}`
          );
        },
        onError: () => {
          ue.error("Failed to update volunteer status");
        }
      }
    );
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `volunteers.item.${index}`,
      className: "card-outline p-5 hover:shadow-elevated transition-smooth group",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary font-semibold text-sm", children: volunteer.name.charAt(0).toUpperCase() }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground truncate", children: volunteer.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-muted-foreground text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Mail, { className: "w-3.5 h-3.5 shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: volunteer.contact })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Badge,
            {
              variant: "outline",
              className: `${statusInfo.className} shrink-0 text-xs font-medium`,
              children: statusInfo.label
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-3", children: volunteer.skills.length > 0 ? volunteer.skills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: `${getSkillBadgeColor(skill)} text-xs`,
            children: skill
          },
          skill
        )) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground italic", children: "No skills listed" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-sm text-muted-foreground mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3.5 h-3.5" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              Number(volunteer.availabilityHours),
              "h/week"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-3.5 h-3.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: volunteer.location || "—" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 pt-3 border-t border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: "outline",
              "data-ocid": `volunteers.edit_button.${index}`,
              className: "flex-1 text-xs h-8 opacity-50 cursor-not-allowed",
              disabled: true,
              title: "Edit volunteer (coming soon)",
              children: "Edit"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              size: "sm",
              variant: isActive ? "outline" : "default",
              "data-ocid": `volunteers.toggle.${index}`,
              onClick: handleToggle,
              disabled: toggleStatus.isPending,
              className: `flex-1 text-xs h-8 ${isActive ? "text-muted-foreground hover:text-destructive hover:border-destructive/40" : ""}`,
              children: toggleStatus.isPending ? "Updating…" : isActive ? "Deactivate" : "Activate"
            }
          )
        ] })
      ]
    }
  );
}
function VolunteersPage() {
  const { data: volunteers = [], isLoading } = useVolunteers();
  const [search, setSearch] = reactExports.useState("");
  const [filter, setFilter] = reactExports.useState("all");
  const filtered = volunteers.filter((v) => {
    const matchesSearch = v.name.toLowerCase().includes(search.toLowerCase()) || v.skills.some((s) => s.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = filter === "all" || filter === "active" && v.status === VolunteerStatus.active || filter === "inactive" && v.status === VolunteerStatus.inactive;
    return matchesSearch && matchesFilter;
  });
  const activeCount = volunteers.filter(
    (v) => v.status === VolunteerStatus.active
  ).length;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "volunteers.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: "Volunteers" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
          volunteers.length,
          " registered · ",
          activeCount,
          " active"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "volunteers.add_button", className: "shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/volunteers/new", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 mr-2" }),
        "Add Volunteer"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Input,
          {
            "data-ocid": "volunteers.search_input",
            placeholder: "Search by name or skill…",
            value: search,
            onChange: (e) => setSearch(e.target.value),
            className: "pl-9"
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Select, { value: filter, onValueChange: setFilter, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          SelectTrigger,
          {
            "data-ocid": "volunteers.filter.tab",
            className: "w-full sm:w-44",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: FILTER_OPTIONS.map((opt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: opt.value, children: opt.label }, opt.value)) })
      ] })
    ] }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton loader
      /* @__PURE__ */ jsxRuntimeExports.jsx(VolunteerSkeleton, {}, i)
    )) }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "volunteers.empty_state",
        className: "flex flex-col items-center justify-center py-20 px-6 text-center card-outline",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "w-8 h-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-semibold text-foreground text-lg mb-1", children: search || filter !== "all" ? "No matches found" : "No volunteers yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: search || filter !== "all" ? "Try adjusting your search or filter to find what you're looking for." : "Start building your volunteer network by registering the first volunteer." }),
          !search && filter === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "volunteers.empty_add_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/volunteers/new", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(UserPlus, { className: "w-4 h-4 mr-2" }),
            "Add First Volunteer"
          ] }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4", children: filtered.map((v, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(VolunteerCard, { volunteer: v, index: i + 1 }, v.id.toString())) })
  ] });
}
export {
  VolunteersPage as default
};
