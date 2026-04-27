import { r as reactExports, N as NeedStatus, j as jsxRuntimeExports, L as Link, B as Button, h as cn, C as ClipboardList, S as Skeleton, f as formatPriority, k as formatNeedStatus, P as Priority, e as getSkillBadgeColor, l as formatDate } from "./index-B2Gm51uE.js";
import { b as useCommunityNeeds, B as Badge, f as useDeleteCommunityNeed } from "./useBackend-DmPVZ9Ij.js";
import { C as Card, a as CardContent } from "./card-BccRyCJD.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { P as Plus } from "./plus-B3D9swNi.js";
import { T as TriangleAlert } from "./triangle-alert-BR4q5XUI.js";
import { M as MapPin } from "./map-pin-BFI7X80J.js";
import { C as CalendarDays } from "./calendar-days-4Zn5ftpN.js";
import { T as Trash2 } from "./trash-2-HrLU-_lZ.js";
const PRIORITY_ORDER = {
  [Priority.critical]: 0,
  [Priority.high]: 1,
  [Priority.medium]: 2,
  [Priority.low]: 3
};
function sortNeeds(needs) {
  return [...needs].sort((a, b) => {
    const pa = PRIORITY_ORDER[a.priority] ?? 99;
    const pb = PRIORITY_ORDER[b.priority] ?? 99;
    if (pa !== pb) return pa - pb;
    const da = a.deadline != null ? Number(a.deadline) : Number.MAX_SAFE_INTEGER;
    const db = b.deadline != null ? Number(b.deadline) : Number.MAX_SAFE_INTEGER;
    return da - db;
  });
}
function NeedCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { className: "card-outline", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-16 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-20 rounded-full" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-28" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-24" })
    ] })
  ] }) });
}
function NeedCard({ need, index }) {
  const deleteMutation = useDeleteCommunityNeed();
  const priority = formatPriority(need.priority);
  const status = formatNeedStatus(need.status);
  const isOpen = need.status === NeedStatus.open;
  const handleDelete = () => {
    deleteMutation.mutate(need.id, {
      onSuccess: () => ue.success("Community need deleted"),
      onError: () => ue.error("Failed to delete need")
    });
  };
  const priorityBorder = {
    [Priority.critical]: "border-l-4 border-l-destructive",
    [Priority.high]: "border-l-4 border-l-accent",
    [Priority.medium]: "border-l-4 border-l-primary",
    [Priority.low]: "border-l-4 border-l-border"
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      "data-ocid": `tasks.item.${index}`,
      className: cn(
        "card-outline transition-smooth hover:shadow-elevated group",
        priorityBorder[need.priority]
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "p-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-3 mb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-sm font-semibold text-foreground leading-snug line-clamp-1 flex-1 min-w-0", children: need.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                "data-ocid": `tasks.priority_badge.${index}`,
                className: cn("text-xs font-medium", priority.className),
                children: priority.label
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                "data-ocid": `tasks.status_badge.${index}`,
                className: cn("text-xs font-medium", status.className),
                children: status.label
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed", children: need.description }),
        need.requiredSkills.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-1.5 mb-3", children: need.requiredSkills.map((skill) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: cn("text-xs px-2 py-0", getSkillBadgeColor(skill)),
            children: skill
          },
          skill
        )) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 truncate", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: need.location })
            ] }),
            need.deadline != null && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 shrink-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-3 w-3" }),
              formatDate(need.deadline)
            ] })
          ] }),
          isOpen && /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "ghost",
              size: "icon",
              "data-ocid": `tasks.delete_button.${index}`,
              onClick: handleDelete,
              disabled: deleteMutation.isPending,
              "aria-label": "Delete community need",
              className: "h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth opacity-0 group-hover:opacity-100 shrink-0",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] })
      ] })
    }
  );
}
function TasksPage() {
  const { data: needs = [], isLoading } = useCommunityNeeds();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const tabs = [
    { value: "all", label: "All" },
    { value: "open", label: "Open" },
    { value: "assigned", label: "Assigned" },
    { value: "completed", label: "Completed" }
  ];
  const filtered = needs.filter((n) => {
    if (activeTab === "all") return true;
    return n.status === activeTab;
  });
  const sorted = sortNeeds(filtered);
  const counts = {
    all: needs.length,
    open: needs.filter((n) => n.status === NeedStatus.open).length,
    assigned: needs.filter((n) => n.status === NeedStatus.assigned).length,
    completed: needs.filter((n) => n.status === NeedStatus.completed).length
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "tasks.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground", children: "Community Needs" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Track and manage open resource needs across communities" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tasks/new", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "tasks.add_button", className: "gap-2 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
        "Add Community Need"
      ] }) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "tasks.filter.tab",
        className: "flex items-center gap-1 border-b border-border",
        role: "tablist",
        children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": activeTab === tab.value,
            onClick: () => setActiveTab(tab.value),
            className: cn(
              "relative flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium transition-smooth",
              activeTab === tab.value ? "text-primary after:absolute after:bottom-0 after:inset-x-0 after:h-0.5 after:bg-primary" : "text-muted-foreground hover:text-foreground"
            ),
            children: [
              tab.label,
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "span",
                {
                  className: cn(
                    "text-xs rounded-full px-1.5 py-0.5 font-mono",
                    activeTab === tab.value ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
                  ),
                  children: counts[tab.value]
                }
              )
            ]
          },
          tab.value
        ))
      }
    ),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3", children: Array.from({ length: 6 }).map((_, i) => (
      // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
      /* @__PURE__ */ jsxRuntimeExports.jsx(NeedCardSkeleton, {}, i)
    )) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "tasks.empty_state",
        className: "flex flex-col items-center justify-center py-20 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex h-16 w-16 items-center justify-center rounded-2xl bg-muted mb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-base font-semibold text-foreground mb-1", children: activeTab === "all" ? "No community needs yet" : `No ${activeTab} needs` }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground max-w-xs mb-6", children: activeTab === "all" ? "Start by adding the first community need to track what resources are required." : `There are currently no ${activeTab} community needs.` }),
          activeTab === "all" && /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tasks/new", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { "data-ocid": "tasks.empty_add_button", className: "gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4" }),
            "Add Community Need"
          ] }) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid gap-3 sm:grid-cols-2 xl:grid-cols-3", children: sorted.map((need, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(NeedCard, { need, index: idx + 1 }, String(need.id))) }),
    !isLoading && sorted.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 pt-2 border-t border-border", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground font-medium flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-3 w-3" }),
        "Priority:"
      ] }),
      [
        {
          label: "Critical",
          cls: "bg-destructive/15 text-destructive border-destructive/30"
        },
        { label: "High", cls: "bg-accent/15 text-accent border-accent/30" },
        {
          label: "Medium",
          cls: "bg-primary/15 text-primary border-primary/30"
        },
        {
          label: "Low",
          cls: "bg-muted text-muted-foreground border-border"
        }
      ].map(({ label, cls }) => /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "outline", className: cn("text-xs", cls), children: label }, label))
    ] })
  ] });
}
export {
  TasksPage as default
};
