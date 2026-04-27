import { b as createLucideIcon, j as jsxRuntimeExports, h as cn, A as AssignmentStatus, B as Button, m as LoaderCircle, C as ClipboardList, U as Users, S as Skeleton, n as formatAssignmentStatus, l as formatDate } from "./index-B2Gm51uE.js";
import { c as useAssignments, a as useVolunteers, b as useCommunityNeeds, h as useRunMatching, i as useCompleteAssignment, B as Badge } from "./useBackend-DmPVZ9Ij.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BccRyCJD.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { C as CircleCheck } from "./circle-check-DbrHv1O3.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  [
    "path",
    {
      d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
      key: "4pj2yx"
    }
  ],
  ["path", { d: "M20 3v4", key: "1olli1" }],
  ["path", { d: "M22 5h-4", key: "1gvqau" }],
  ["path", { d: "M4 17v2", key: "vumght" }],
  ["path", { d: "M5 18H3", key: "zchphs" }]
];
const Sparkles = createLucideIcon("sparkles", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M16 7h6v6", key: "box55l" }],
  ["path", { d: "m22 7-8.5 8.5-5-5L2 17", key: "1t1m79" }]
];
const TrendingUp = createLucideIcon("trending-up", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
      key: "1xq2db"
    }
  ]
];
const Zap = createLucideIcon("zap", __iconNode);
function Table({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "table-container",
      className: "relative w-full overflow-x-auto",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "table",
        {
          "data-slot": "table",
          className: cn("w-full caption-bottom text-sm", className),
          ...props
        }
      )
    }
  );
}
function TableHeader({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "thead",
    {
      "data-slot": "table-header",
      className: cn("[&_tr]:border-b", className),
      ...props
    }
  );
}
function TableBody({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tbody",
    {
      "data-slot": "table-body",
      className: cn("[&_tr:last-child]:border-0", className),
      ...props
    }
  );
}
function TableRow({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "tr",
    {
      "data-slot": "table-row",
      className: cn(
        "hover:bg-muted/50 data-[state=selected]:bg-muted border-b transition-colors",
        className
      ),
      ...props
    }
  );
}
function TableHead({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "th",
    {
      "data-slot": "table-head",
      className: cn(
        "text-foreground h-10 px-2 text-left align-middle font-medium whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function TableCell({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "td",
    {
      "data-slot": "table-cell",
      className: cn(
        "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
        className
      ),
      ...props
    }
  );
}
function MatchScoreBar({ score }) {
  const n = Number(score);
  const barColor = n >= 75 ? "bg-primary" : n >= 50 ? "bg-amber-500" : "bg-destructive";
  const textColor = n >= 75 ? "text-primary" : n >= 50 ? "text-amber-600" : "text-destructive";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-2 bg-muted rounded-full overflow-hidden min-w-[80px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-full rounded-full transition-all duration-500",
          barColor
        ),
        style: { width: `${Math.min(n, 100)}%` }
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "span",
      {
        className: cn(
          "text-sm font-semibold tabular-nums w-10 shrink-0",
          textColor
        ),
        children: [
          n,
          "%"
        ]
      }
    )
  ] });
}
function StatCard({
  label,
  value,
  icon: Icon,
  accent
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Card,
    {
      className: cn(
        "card-outline shadow-subtle transition-smooth hover:shadow-elevated",
        accent && "border-primary/30 bg-primary/5"
      ),
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-5 pb-4 px-5 flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "p-2.5 rounded-lg shrink-0",
              accent ? "bg-primary/15 text-primary" : "bg-muted text-muted-foreground"
            ),
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "w-5 h-5" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-bold text-foreground tabular-nums leading-none mb-0.5", children: value }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground truncate", children: label })
        ] })
      ] })
    }
  );
}
function EmptyAssignments({
  onRun,
  loading
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "matching.empty_state",
      className: "flex flex-col items-center justify-center py-20 gap-5 text-center",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-8 h-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "text-lg font-semibold text-foreground mb-1", children: "No assignments yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Run the smart matching engine to automatically pair volunteers with community needs based on skills, location, and priority." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": "matching.run_button_empty",
            size: "lg",
            onClick: onRun,
            disabled: loading,
            className: "gap-2",
            children: [
              loading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
              loading ? "Running…" : "Run Matching Engine"
            ]
          }
        )
      ]
    }
  );
}
function AssignmentRow({
  assignment,
  index,
  volunteerName,
  taskTitle,
  onComplete,
  completing
}) {
  const statusFmt = formatAssignmentStatus(assignment.status);
  const isActive = assignment.status === AssignmentStatus.active;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    TableRow,
    {
      "data-ocid": `matching.item.${index}`,
      className: "hover:bg-muted/30 transition-colors duration-150",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "font-medium text-foreground max-w-[140px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block", title: volunteerName, children: volunteerName }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[160px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate block text-foreground", title: taskTitle, children: taskTitle }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "min-w-[140px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MatchScoreBar, { score: assignment.matchScore }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "max-w-[220px]", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground line-clamp-2 leading-snug", children: assignment.matchReason }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "whitespace-nowrap text-muted-foreground text-sm", children: formatDate(assignment.assignedAt) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: cn("text-xs border capitalize", statusFmt.className),
            children: statusFmt.label
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableCell, { className: "text-right", children: isActive ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            "data-ocid": `matching.complete_button.${index}`,
            size: "sm",
            variant: "outline",
            onClick: () => onComplete(assignment.id),
            disabled: completing,
            className: "gap-1.5 border-primary/30 text-primary hover:bg-primary/10 hover:text-primary transition-smooth",
            children: [
              completing ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-3.5 h-3.5 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-3.5 h-3.5" }),
              "Complete"
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) })
      ]
    }
  );
}
function MatchingPage() {
  const { data: assignments = [], isLoading: loadingAssignments } = useAssignments();
  const { data: volunteers = [] } = useVolunteers();
  const { data: needs = [] } = useCommunityNeeds();
  const runMatching = useRunMatching();
  const completeAssignment = useCompleteAssignment();
  const volunteerMap = new Map(volunteers.map((v) => [String(v.id), v.name]));
  const needMap = new Map(needs.map((n) => [String(n.id), n.title]));
  const total = assignments.length;
  const active = assignments.filter(
    (a) => a.status === AssignmentStatus.active
  ).length;
  const oneWeekAgo = BigInt(Date.now() - 7 * 24 * 60 * 60 * 1e3) * 1000000n;
  const completedThisWeek = assignments.filter(
    (a) => a.status === AssignmentStatus.completed && a.assignedAt >= oneWeekAgo
  ).length;
  const sorted = [...assignments].sort((a, b) => {
    if (a.status !== b.status) {
      return a.status === AssignmentStatus.active ? -1 : 1;
    }
    return Number(b.matchScore) - Number(a.matchScore);
  });
  function handleRunMatching() {
    runMatching.mutate(void 0, {
      onSuccess: (newAssignments) => {
        const count = newAssignments.length;
        ue.success(
          count > 0 ? `✅ ${count} new assignment${count !== 1 ? "s" : ""} created` : "Matching complete — no new matches found",
          { duration: 5e3 }
        );
      },
      onError: () => {
        ue.error("Matching failed. Please try again.");
      }
    });
  }
  function handleComplete(id) {
    completeAssignment.mutate(id, {
      onSuccess: (ok) => {
        if (ok) ue.success("Assignment marked as complete");
        else ue.error("Could not complete assignment");
      },
      onError: () => ue.error("Error completing assignment")
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "matching.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-bold text-foreground font-display", children: "Smart Volunteer Matching" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: "Automatically pair volunteers to community needs using skill matching and priority scoring." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          "data-ocid": "matching.run_button",
          size: "lg",
          onClick: handleRunMatching,
          disabled: runMatching.isPending,
          className: "gap-2 shadow-subtle shrink-0",
          children: [
            runMatching.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-4 h-4" }),
            runMatching.isPending ? "Running…" : "Run Matching"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 sm:grid-cols-3 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Total Assignments",
          value: total,
          icon: ClipboardList
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Active Assignments",
          value: active,
          icon: Users,
          accent: true
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        StatCard,
        {
          label: "Completed This Week",
          value: completedThisWeek,
          icon: TrendingUp
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "card-outline shadow-subtle", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(CardTitle, { className: "text-base font-semibold text-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4 text-primary" }),
        "Assignment Log",
        total > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-auto text-xs", children: total })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(CardContent, { className: "p-0", children: loadingAssignments ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-12 w-full rounded-lg" }, i)) }) : sorted.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmptyAssignments,
        {
          onRun: handleRunMatching,
          loading: runMatching.isPending
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Table, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(TableRow, { className: "hover:bg-transparent border-b border-border", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[140px]", children: "Volunteer" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[160px]", children: "Task / Need" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[160px]", children: "Match Score" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground", children: "Match Reason" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[120px]", children: "Date Assigned" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[100px]", children: "Status" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TableHead, { className: "text-xs font-semibold uppercase tracking-wide text-muted-foreground w-[110px] text-right", children: "Action" })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(TableBody, { children: sorted.map((assignment, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          AssignmentRow,
          {
            assignment,
            index: i + 1,
            volunteerName: volunteerMap.get(String(assignment.volunteerId)) ?? "Unknown Volunteer",
            taskTitle: needMap.get(String(assignment.needId)) ?? "Unknown Task",
            onComplete: handleComplete,
            completing: completeAssignment.isPending && completeAssignment.variables === assignment.id
          },
          String(assignment.id)
        )) })
      ] }) }) })
    ] })
  ] });
}
export {
  MatchingPage as default
};
