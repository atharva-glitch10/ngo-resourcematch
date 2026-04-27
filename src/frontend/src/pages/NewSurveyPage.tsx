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
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, GripVertical, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useCreateSurvey } from "../hooks/useBackend";
import type { SurveyQuestion } from "../types/index";
import { QuestionType } from "../types/index";

// ─── Types ────────────────────────────────────────────────────────────────────
interface DraftQuestion {
  uid: string;
  questionText: string;
  questionType: QuestionType;
  options: string[];
}

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  [QuestionType.text]: "Text Response",
  [QuestionType.multipleChoice]: "Multiple Choice",
  [QuestionType.rating]: "Rating 1–5",
};

// ─── Question block ───────────────────────────────────────────────────────────
function QuestionBlock({
  q,
  index,
  onChange,
  onRemove,
  canRemove,
}: {
  q: DraftQuestion;
  index: number;
  onChange: (uid: string, patch: Partial<DraftQuestion>) => void;
  onRemove: (uid: string) => void;
  canRemove: boolean;
}) {
  function addOption() {
    onChange(q.uid, { options: [...q.options, ""] });
  }

  function updateOption(i: number, val: string) {
    const opts = [...q.options];
    opts[i] = val;
    onChange(q.uid, { options: opts });
  }

  function removeOption(i: number) {
    onChange(q.uid, { options: q.options.filter((_, idx) => idx !== i) });
  }

  return (
    <div
      data-ocid={`new-survey.question.${index}`}
      className="border border-border rounded-lg bg-card p-4 space-y-3"
    >
      {/* Block header */}
      <div className="flex items-center gap-2">
        <GripVertical className="h-4 w-4 text-muted-foreground shrink-0" />
        <Badge variant="secondary" className="text-xs shrink-0">
          Q{index}
        </Badge>
        <span className="flex-1 text-xs text-muted-foreground font-medium uppercase tracking-wide">
          {QUESTION_TYPE_LABELS[q.questionType]}
        </span>
        {canRemove && (
          <button
            type="button"
            onClick={() => onRemove(q.uid)}
            data-ocid={`new-survey.remove_question.${index}`}
            className="h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
            aria-label="Remove question"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Question text */}
      <div className="space-y-1.5">
        <Label htmlFor={`qtext-${q.uid}`} className="text-sm font-medium">
          Question Text <span className="text-destructive">*</span>
        </Label>
        <Input
          id={`qtext-${q.uid}`}
          value={q.questionText}
          onChange={(e) => onChange(q.uid, { questionText: e.target.value })}
          placeholder="e.g. How would you rate community health services?"
          data-ocid={`new-survey.question_text.${index}`}
        />
      </div>

      {/* Type selector */}
      <div className="space-y-1.5">
        <Label className="text-sm font-medium">Question Type</Label>
        <Select
          value={q.questionType}
          onValueChange={(v) =>
            onChange(q.uid, {
              questionType: v as QuestionType,
              options: v === QuestionType.multipleChoice ? [""] : [],
            })
          }
        >
          <SelectTrigger
            data-ocid={`new-survey.question_type.${index}`}
            className="w-full"
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.values(QuestionType).map((qt) => (
              <SelectItem key={qt} value={qt}>
                {QUESTION_TYPE_LABELS[qt]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Multiple choice options */}
      {q.questionType === QuestionType.multipleChoice && (
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Options <span className="text-destructive">*</span>
          </Label>
          {q.options.map((opt, oi) => (
            <div key={`${q.uid}-opt-${oi}`} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-5 shrink-0 text-center">
                {oi + 1}.
              </span>
              <Input
                value={opt}
                onChange={(e) => updateOption(oi, e.target.value)}
                placeholder={`Option ${oi + 1}`}
                data-ocid={`new-survey.option.${index}.${oi + 1}`}
                className="flex-1"
              />
              {q.options.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeOption(oi)}
                  data-ocid={`new-survey.remove_option.${index}.${oi + 1}`}
                  className="h-7 w-7 flex items-center justify-center rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
                  aria-label="Remove option"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={addOption}
            data-ocid={`new-survey.add_option.${index}`}
            className="mt-1"
          >
            <Plus className="h-3.5 w-3.5 mr-1.5" />
            Add Option
          </Button>
        </div>
      )}

      {/* Rating preview */}
      {q.questionType === QuestionType.rating && (
        <p className="text-xs text-muted-foreground italic">
          Respondents will select a rating from 1 (lowest) to 5 (highest).
        </p>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
function uid() {
  return Math.random().toString(36).slice(2, 9);
}

export default function NewSurveyPage() {
  const navigate = useNavigate();
  const createSurvey = useCreateSurvey();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [area, setArea] = useState("");
  const [questions, setQuestions] = useState<DraftQuestion[]>([
    {
      uid: uid(),
      questionText: "",
      questionType: QuestionType.text,
      options: [],
    },
  ]);

  function addQuestion() {
    setQuestions((prev) => [
      ...prev,
      {
        uid: uid(),
        questionText: "",
        questionType: QuestionType.text,
        options: [],
      },
    ]);
  }

  function updateQuestion(id: string, patch: Partial<DraftQuestion>) {
    setQuestions((prev) =>
      prev.map((q) => (q.uid === id ? { ...q, ...patch } : q)),
    );
  }

  function removeQuestion(id: string) {
    setQuestions((prev) => prev.filter((q) => q.uid !== id));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!title.trim()) {
      toast.error("Survey title is required.");
      return;
    }
    if (!description.trim()) {
      toast.error("Description is required.");
      return;
    }
    if (!area.trim()) {
      toast.error("Community area is required.");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.questionText.trim()) {
        toast.error(`Question ${i + 1} text is required.`);
        return;
      }
      if (q.questionType === QuestionType.multipleChoice) {
        const validOpts = q.options.filter((o) => o.trim());
        if (validOpts.length < 2) {
          toast.error(`Question ${i + 1} needs at least 2 options.`);
          return;
        }
      }
    }

    const surveyQuestions: SurveyQuestion[] = questions.map((q, i) => ({
      id: BigInt(i + 1),
      questionText: q.questionText.trim(),
      questionType: q.questionType,
      options:
        q.questionType === QuestionType.multipleChoice
          ? q.options.filter((o) => o.trim())
          : undefined,
    }));

    await createSurvey.mutateAsync({
      title: title.trim(),
      description: description.trim(),
      area: area.trim(),
      questions: surveyQuestions,
    });

    toast.success("Survey created successfully!");
    navigate({ to: "/surveys" });
  }

  return (
    <div data-ocid="new-survey.page" className="max-w-2xl mx-auto space-y-6">
      {/* Page header */}
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="sm"
          asChild
          data-ocid="new-survey.back_button"
          className="text-muted-foreground"
        >
          <Link to="/surveys">
            <ArrowLeft className="h-4 w-4 mr-1.5" />
            Surveys
          </Link>
        </Button>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-foreground font-display">
          Create New Survey
        </h2>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Design a survey to collect community data from field staff.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Survey details */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold">
              Survey Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="survey-title" className="text-sm font-medium">
                Survey Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="survey-title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Community Health Assessment – June 2026"
                data-ocid="new-survey.title_input"
              />
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="survey-description"
                className="text-sm font-medium"
              >
                Description <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="survey-description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Briefly explain the purpose of this survey…"
                rows={3}
                data-ocid="new-survey.description_input"
                className="resize-none"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="survey-area" className="text-sm font-medium">
                Community Area <span className="text-destructive">*</span>
              </Label>
              <Input
                id="survey-area"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                placeholder="e.g. Nairobi East, Block 7"
                data-ocid="new-survey.area_input"
              />
            </div>
          </CardContent>
        </Card>

        {/* Questions */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-foreground">
              Questions
              <Badge variant="secondary" className="ml-2 text-xs">
                {questions.length}
              </Badge>
            </h3>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addQuestion}
              data-ocid="new-survey.add_question_button"
            >
              <Plus className="h-3.5 w-3.5 mr-1.5" />
              Add Question
            </Button>
          </div>

          <div className="space-y-3">
            {questions.map((q, i) => (
              <QuestionBlock
                key={q.uid}
                q={q}
                index={i + 1}
                onChange={updateQuestion}
                onRemove={removeQuestion}
                canRemove={questions.length > 1}
              />
            ))}
          </div>
        </div>

        {/* Form actions */}
        <div className="flex items-center gap-3 pt-2 border-t border-border">
          <Button
            type="submit"
            disabled={createSurvey.isPending}
            data-ocid="new-survey.submit_button"
          >
            {createSurvey.isPending ? "Creating…" : "Create Survey"}
          </Button>
          <Button
            type="button"
            variant="outline"
            asChild
            data-ocid="new-survey.cancel_button"
          >
            <Link to="/surveys">Cancel</Link>
          </Button>
        </div>
      </form>
    </div>
  );
}
