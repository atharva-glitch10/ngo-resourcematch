import { b as createLucideIcon, j as jsxRuntimeExports, B as Button, L as Link, S as Skeleton, U as Users, r as reactExports, C as ClipboardList, Q as QuestionType } from "./index-B2Gm51uE.js";
import { j as useSurveys, B as Badge, k as useSubmitSurveyResponse } from "./useBackend-DmPVZ9Ij.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BccRyCJD.js";
import { L as Label } from "./label-BTRKJjor.js";
import { T as Textarea } from "./textarea-BnHYjMxF.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { P as Plus } from "./plus-B3D9swNi.js";
import { M as MapPin } from "./map-pin-BFI7X80J.js";
import { C as Calendar } from "./calendar-CMSaRr4b.js";
import { C as ChevronUp, a as ChevronDown } from "./chevron-up-Dxo-ek2m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z", key: "1lielz" }]
];
const MessageSquare = createLucideIcon("message-square", __iconNode$1);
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
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
function formatDate(ts) {
  return new Date(Number(ts) / 1e6).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}
function RatingInput({
  value,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-2", "aria-label": "Rating 1 to 5", children: [1, 2, 3, 4, 5].map((n) => {
    const active = value === String(n);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        type: "button",
        "aria-pressed": active,
        onClick: () => onChange(String(n)),
        className: `flex items-center gap-1 px-3 py-1.5 rounded-lg border text-sm font-medium transition-smooth ${active ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"}`,
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Star, { className: `h-3.5 w-3.5 ${active ? "fill-current" : ""}` }),
          n
        ]
      },
      n
    );
  }) });
}
function ResponseForm({
  survey,
  onClose
}) {
  const submitMutation = useSubmitSurveyResponse();
  const [respondent, setRespondent] = reactExports.useState("");
  const [answers, setAnswers] = reactExports.useState({});
  const [submitted, setSubmitted] = reactExports.useState(false);
  const setAnswer = (questionId, val) => setAnswers((prev) => ({ ...prev, [String(questionId)]: val }));
  async function handleSubmit(e) {
    e.preventDefault();
    if (!respondent.trim()) {
      ue.error("Please enter your name.");
      return;
    }
    const unanswered = survey.questions.find(
      (q) => !(answers[String(q.id)] ?? "").trim()
    );
    if (unanswered) {
      ue.error(`Please answer: "${unanswered.questionText}"`);
      return;
    }
    const answerList = survey.questions.map((q) => ({
      questionId: q.id,
      answer: answers[String(q.id)] ?? ""
    }));
    await submitMutation.mutateAsync({
      surveyId: survey.id,
      respondent: respondent.trim(),
      answers: answerList
    });
    setSubmitted(true);
    ue.success("Response submitted — thank you!");
  }
  if (submitted) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "survey.success_state",
        className: "flex flex-col items-center gap-3 py-8 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-6 w-6 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-base font-semibold text-foreground", children: "Response submitted!" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Thank you for contributing to this survey." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: onClose,
              "data-ocid": "survey.close_button",
              children: "Close"
            }
          )
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Label,
        {
          htmlFor: `respondent-${String(survey.id)}`,
          className: "text-sm font-medium",
          children: [
            "Your Name ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          id: `respondent-${String(survey.id)}`,
          type: "text",
          value: respondent,
          onChange: (e) => setRespondent(e.target.value),
          placeholder: "Enter your name",
          "data-ocid": "survey.respondent_input",
          className: "w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        }
      )
    ] }),
    survey.questions.map((q, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
        idx + 1,
        ". ",
        q.questionText,
        " ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
      ] }),
      q.questionType === QuestionType.text && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Textarea,
        {
          value: answers[String(q.id)] ?? "",
          onChange: (e) => setAnswer(q.id, e.target.value),
          placeholder: "Type your answer…",
          rows: 3,
          "data-ocid": `survey.answer_input.${idx + 1}`,
          className: "resize-none"
        }
      ),
      q.questionType === QuestionType.multipleChoice && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", role: "radiogroup", children: (q.options ?? []).map((opt) => {
        const checked = answers[String(q.id)] === opt;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "label",
          {
            className: "flex items-center gap-2.5 cursor-pointer group",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "radio",
                  name: `q-${String(q.id)}`,
                  value: opt,
                  checked,
                  onChange: () => setAnswer(q.id, opt),
                  "data-ocid": `survey.choice.${idx + 1}`,
                  className: "accent-primary h-4 w-4"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground group-hover:text-primary transition-colors", children: opt })
            ]
          },
          opt
        );
      }) }),
      q.questionType === QuestionType.rating && /* @__PURE__ */ jsxRuntimeExports.jsx(
        RatingInput,
        {
          value: answers[String(q.id)] ?? "",
          onChange: (v) => setAnswer(q.id, v)
        }
      )
    ] }, String(q.id))),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "submit",
          disabled: submitMutation.isPending,
          "data-ocid": "survey.submit_button",
          children: submitMutation.isPending ? "Submitting…" : "Submit Response"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          type: "button",
          variant: "outline",
          onClick: onClose,
          "data-ocid": "survey.cancel_button",
          children: "Cancel"
        }
      )
    ] })
  ] });
}
function SurveyCard({ survey, index }) {
  const [expanded, setExpanded] = reactExports.useState(false);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Card,
    {
      "data-ocid": `surveys.item.${index}`,
      className: "overflow-hidden transition-smooth hover:shadow-elevated",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold text-foreground leading-snug truncate", children: survey.title }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-1 text-sm text-muted-foreground line-clamp-2", children: survey.description })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "shrink-0 text-xs", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-3 w-3 mr-1" }),
            survey.area
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "pt-0 space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-4 text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(MessageSquare, { className: "h-3.5 w-3.5" }),
              survey.questions.length,
              " question",
              survey.questions.length !== 1 ? "s" : ""
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5" }),
              formatDate(survey.createdAt)
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "outline",
              size: "sm",
              onClick: () => setExpanded((v) => !v),
              "data-ocid": `surveys.fill_button.${index}`,
              className: "w-full justify-between",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: expanded ? "Hide Form" : "Fill Out Survey" }),
                expanded ? /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronUp, { className: "h-4 w-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronDown, { className: "h-4 w-4" })
              ]
            }
          ),
          expanded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "border-t border-border pt-4 animate-in fade-in slide-in-from-top-2 duration-200", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ResponseForm, { survey, onClose: () => setExpanded(false) }) })
        ] })
      ]
    }
  );
}
function SurveysPage() {
  const { data: surveys = [], isLoading } = useSurveys();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "surveys.page", className: "space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground font-display", children: "Community Surveys" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: "Collect field data and community feedback" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "surveys.create_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/surveys/new", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
        "Create Survey"
      ] }) })
    ] }),
    isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "surveys.loading_state",
        className: "grid grid-cols-1 md:grid-cols-2 gap-4",
        children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { className: "p-5 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-3/4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-1/2" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9 w-full mt-2" })
        ] }, i))
      }
    ),
    !isLoading && surveys.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "surveys.empty_state",
        className: "flex flex-col items-center justify-center py-20 gap-4 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg font-semibold text-foreground", children: "No surveys yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Create your first survey to start collecting community data." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { asChild: true, "data-ocid": "surveys.empty_create_button", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/surveys/new", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-4 w-4 mr-1.5" }),
            "Create Survey"
          ] }) })
        ]
      }
    ),
    !isLoading && surveys.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-4", children: surveys.map((survey, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(SurveyCard, { survey, index: i + 1 }, String(survey.id))) })
  ] });
}
export {
  SurveysPage as default
};
