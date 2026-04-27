import { b as createLucideIcon, u as useNavigate, r as reactExports, Q as QuestionType, j as jsxRuntimeExports, B as Button, L as Link, X } from "./index-B2Gm51uE.js";
import { l as useCreateSurvey, B as Badge } from "./useBackend-DmPVZ9Ij.js";
import { C as Card, b as CardHeader, c as CardTitle, a as CardContent } from "./card-BccRyCJD.js";
import { I as Input } from "./input-euBShgFZ.js";
import { L as Label } from "./label-BTRKJjor.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-BiM5YsML.js";
import { T as Textarea } from "./textarea-BnHYjMxF.js";
import { u as ue } from "./index-BNDxZTyG.js";
import { A as ArrowLeft } from "./arrow-left-BaH2rYw6.js";
import { P as Plus } from "./plus-B3D9swNi.js";
import { T as Trash2 } from "./trash-2-HrLU-_lZ.js";
import "./chevron-up-Dxo-ek2m.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "9", cy: "12", r: "1", key: "1vctgf" }],
  ["circle", { cx: "9", cy: "5", r: "1", key: "hp0tcf" }],
  ["circle", { cx: "9", cy: "19", r: "1", key: "fkjjf6" }],
  ["circle", { cx: "15", cy: "12", r: "1", key: "1tmaij" }],
  ["circle", { cx: "15", cy: "5", r: "1", key: "19l28e" }],
  ["circle", { cx: "15", cy: "19", r: "1", key: "f4zoj3" }]
];
const GripVertical = createLucideIcon("grip-vertical", __iconNode);
const QUESTION_TYPE_LABELS = {
  [QuestionType.text]: "Text Response",
  [QuestionType.multipleChoice]: "Multiple Choice",
  [QuestionType.rating]: "Rating 1–5"
};
function QuestionBlock({
  q,
  index,
  onChange,
  onRemove,
  canRemove
}) {
  function addOption() {
    onChange(q.uid, { options: [...q.options, ""] });
  }
  function updateOption(i, val) {
    const opts = [...q.options];
    opts[i] = val;
    onChange(q.uid, { options: opts });
  }
  function removeOption(i) {
    onChange(q.uid, { options: q.options.filter((_, idx) => idx !== i) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": `new-survey.question.${index}`,
      className: "border border-border rounded-lg bg-card p-4 space-y-3",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(GripVertical, { className: "h-4 w-4 text-muted-foreground shrink-0" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { variant: "secondary", className: "text-xs shrink-0", children: [
            "Q",
            index
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "flex-1 text-xs text-muted-foreground font-medium uppercase tracking-wide", children: QUESTION_TYPE_LABELS[q.questionType] }),
          canRemove && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => onRemove(q.uid),
              "data-ocid": `new-survey.remove_question.${index}`,
              className: "h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
              "aria-label": "Remove question",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "h-3.5 w-3.5" })
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: `qtext-${q.uid}`, className: "text-sm font-medium", children: [
            "Question Text ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              id: `qtext-${q.uid}`,
              value: q.questionText,
              onChange: (e) => onChange(q.uid, { questionText: e.target.value }),
              placeholder: "e.g. How would you rate community health services?",
              "data-ocid": `new-survey.question_text.${index}`
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { className: "text-sm font-medium", children: "Question Type" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Select,
            {
              value: q.questionType,
              onValueChange: (v) => onChange(q.uid, {
                questionType: v,
                options: v === QuestionType.multipleChoice ? [""] : []
              }),
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  SelectTrigger,
                  {
                    "data-ocid": `new-survey.question_type.${index}`,
                    className: "w-full",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {})
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: Object.values(QuestionType).map((qt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: qt, children: QUESTION_TYPE_LABELS[qt] }, qt)) })
              ]
            }
          )
        ] }),
        q.questionType === QuestionType.multipleChoice && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { className: "text-sm font-medium", children: [
            "Options ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
          ] }),
          q.options.map((opt, oi) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground w-5 shrink-0 text-center", children: [
              oi + 1,
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                value: opt,
                onChange: (e) => updateOption(oi, e.target.value),
                placeholder: `Option ${oi + 1}`,
                "data-ocid": `new-survey.option.${index}.${oi + 1}`,
                className: "flex-1"
              }
            ),
            q.options.length > 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => removeOption(oi),
                "data-ocid": `new-survey.remove_option.${index}.${oi + 1}`,
                className: "h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth",
                "aria-label": "Remove option",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "h-3.5 w-3.5" })
              }
            )
          ] }, `${q.uid}-opt-${oi}`)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: addOption,
              "data-ocid": `new-survey.add_option.${index}`,
              className: "mt-1",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Add Option"
              ]
            }
          )
        ] }),
        q.questionType === QuestionType.rating && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground italic", children: "Respondents will select a rating from 1 (lowest) to 5 (highest)." })
      ]
    }
  );
}
function uid() {
  return Math.random().toString(36).slice(2, 9);
}
function NewSurveyPage() {
  const navigate = useNavigate();
  const createSurvey = useCreateSurvey();
  const [title, setTitle] = reactExports.useState("");
  const [description, setDescription] = reactExports.useState("");
  const [area, setArea] = reactExports.useState("");
  const [questions, setQuestions] = reactExports.useState([
    {
      uid: uid(),
      questionText: "",
      questionType: QuestionType.text,
      options: []
    }
  ]);
  function addQuestion() {
    setQuestions((prev) => [
      ...prev,
      {
        uid: uid(),
        questionText: "",
        questionType: QuestionType.text,
        options: []
      }
    ]);
  }
  function updateQuestion(id, patch) {
    setQuestions(
      (prev) => prev.map((q) => q.uid === id ? { ...q, ...patch } : q)
    );
  }
  function removeQuestion(id) {
    setQuestions((prev) => prev.filter((q) => q.uid !== id));
  }
  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      ue.error("Survey title is required.");
      return;
    }
    if (!description.trim()) {
      ue.error("Description is required.");
      return;
    }
    if (!area.trim()) {
      ue.error("Community area is required.");
      return;
    }
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        ue.error(`Question ${i + 1} text is required.`);
        return;
      }
      if (q.questionType === QuestionType.multipleChoice) {
        const validOpts = q.options.filter((o) => o.trim());
        if (validOpts.length < 2) {
          ue.error(`Question ${i + 1} needs at least 2 options.`);
          return;
        }
      }
    }
    const surveyQuestions = questions.map((q, i) => ({
      id: BigInt(i + 1),
      questionText: q.questionText.trim(),
      questionType: q.questionType,
      options: q.questionType === QuestionType.multipleChoice ? q.options.filter((o) => o.trim()) : void 0
    }));
    await createSurvey.mutateAsync({
      title: title.trim(),
      description: description.trim(),
      area: area.trim(),
      questions: surveyQuestions
    });
    ue.success("Survey created successfully!");
    navigate({ to: "/surveys" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "new-survey.page", className: "max-w-2xl mx-auto space-y-6", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      Button,
      {
        variant: "ghost",
        size: "sm",
        asChild: true,
        "data-ocid": "new-survey.back_button",
        className: "text-muted-foreground",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/surveys", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4 mr-1.5" }),
          "Surveys"
        ] })
      }
    ) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-2xl font-bold text-foreground font-display", children: "Create New Survey" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-0.5 text-sm text-muted-foreground", children: "Design a survey to collect community data from field staff." })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmit, className: "space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Card, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "text-base font-semibold", children: "Survey Details" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "survey-title", className: "text-sm font-medium", children: [
              "Survey Title ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "survey-title",
                value: title,
                onChange: (e) => setTitle(e.target.value),
                placeholder: "e.g. Community Health Assessment – June 2026",
                "data-ocid": "new-survey.title_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Label,
              {
                htmlFor: "survey-description",
                className: "text-sm font-medium",
                children: [
                  "Description ",
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "survey-description",
                value: description,
                onChange: (e) => setDescription(e.target.value),
                placeholder: "Briefly explain the purpose of this survey…",
                rows: 3,
                "data-ocid": "new-survey.description_input",
                className: "resize-none"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "survey-area", className: "text-sm font-medium", children: [
              "Community Area ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "survey-area",
                value: area,
                onChange: (e) => setArea(e.target.value),
                placeholder: "e.g. Nairobi East, Block 7",
                "data-ocid": "new-survey.area_input"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "text-base font-semibold text-foreground", children: [
            "Questions",
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-2 text-xs", children: questions.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              type: "button",
              variant: "outline",
              size: "sm",
              onClick: addQuestion,
              "data-ocid": "new-survey.add_question_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Add Question"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: questions.map((q, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          QuestionBlock,
          {
            q,
            index: i + 1,
            onChange: updateQuestion,
            onRemove: removeQuestion,
            canRemove: questions.length > 1
          },
          q.uid
        )) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 pt-2 border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "submit",
            disabled: createSurvey.isPending,
            "data-ocid": "new-survey.submit_button",
            children: createSurvey.isPending ? "Creating…" : "Create Survey"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            variant: "outline",
            asChild: true,
            "data-ocid": "new-survey.cancel_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/surveys", children: "Cancel" })
          }
        )
      ] })
    ] })
  ] });
}
export {
  NewSurveyPage as default
};
