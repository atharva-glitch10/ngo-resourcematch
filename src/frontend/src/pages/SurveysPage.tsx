import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link } from "@tanstack/react-router";
import {
  Calendar,
  ChevronDown,
  ChevronUp,
  ClipboardList,
  MapPin,
  MessageSquare,
  Plus,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitSurveyResponse, useSurveys } from "../hooks/useBackend";
import type { Answer, Survey, SurveyQuestion } from "../types/index";
import { QuestionType } from "../types/index";

function formatDate(ts: bigint): string {
  return new Date(Number(ts) / 1_000_000).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

// ─── Rating input ────────────────────────────────────────────────────────────
function RatingInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="flex gap-2" aria-label="Rating 1 to 5">
      {[1, 2, 3, 4, 5].map((n) => {
        const active = value === String(n);
        return (
          <button
            key={n}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(String(n))}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-lg border text-sm font-medium transition-smooth ${
              active
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:border-primary hover:text-primary"
            }`}
          >
            <Star className={`h-3.5 w-3.5 ${active ? "fill-current" : ""}`} />
            {n}
          </button>
        );
      })}
    </div>
  );
}

// ─── Inline response form ─────────────────────────────────────────────────────
function ResponseForm({
  survey,
  onClose,
}: {
  survey: Survey;
  onClose: () => void;
}) {
  const submitMutation = useSubmitSurveyResponse();
  const [respondent, setRespondent] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const setAnswer = (questionId: bigint, val: string) =>
    setAnswers((prev) => ({ ...prev, [String(questionId)]: val }));

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!respondent.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    const unanswered = survey.questions.find(
      (q) => !(answers[String(q.id)] ?? "").trim(),
    );
    if (unanswered) {
      toast.error(`Please answer: "${unanswered.questionText}"`);
      return;
    }

    const answerList: Answer[] = survey.questions.map((q) => ({
      questionId: q.id,
      answer: answers[String(q.id)] ?? "",
    }));

    await submitMutation.mutateAsync({
      surveyId: survey.id,
      respondent: respondent.trim(),
      answers: answerList,
    });

    setSubmitted(true);
    toast.success("Response submitted — thank you!");
  }

  if (submitted) {
    return (
      <div
        data-ocid="survey.success_state"
        className="flex flex-col items-center gap-3 py-8 text-center"
      >
        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
          <ClipboardList className="h-6 w-6 text-primary" />
        </div>
        <p className="text-base font-semibold text-foreground">
          Response submitted!
        </p>
        <p className="text-sm text-muted-foreground">
          Thank you for contributing to this survey.
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={onClose}
          data-ocid="survey.close_button"
        >
          Close
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Respondent name */}
      <div className="space-y-1.5">
        <Label
          htmlFor={`respondent-${String(survey.id)}`}
          className="text-sm font-medium"
        >
          Your Name <span className="text-destructive">*</span>
        </Label>
        <input
          id={`respondent-${String(survey.id)}`}
          type="text"
          value={respondent}
          onChange={(e) => setRespondent(e.target.value)}
          placeholder="Enter your name"
          data-ocid="survey.respondent_input"
          className="w-full px-3 py-2 rounded-md border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
      </div>

      {/* Questions */}
      {survey.questions.map((q: SurveyQuestion, idx: number) => (
        <div key={String(q.id)} className="space-y-1.5">
          <Label className="text-sm font-medium">
            {idx + 1}. {q.questionText}{" "}
            <span className="text-destructive">*</span>
          </Label>

          {q.questionType === QuestionType.text && (
            <Textarea
              value={answers[String(q.id)] ?? ""}
              onChange={(e) => setAnswer(q.id, e.target.value)}
              placeholder="Type your answer…"
              rows={3}
              data-ocid={`survey.answer_input.${idx + 1}`}
              className="resize-none"
            />
          )}

          {q.questionType === QuestionType.multipleChoice && (
            <div className="space-y-2" role="radiogroup">
              {(q.options ?? []).map((opt: string) => {
                const checked = answers[String(q.id)] === opt;
                return (
                  <label
                    key={opt}
                    className="flex items-center gap-2.5 cursor-pointer group"
                  >
                    <input
                      type="radio"
                      name={`q-${String(q.id)}`}
                      value={opt}
                      checked={checked}
                      onChange={() => setAnswer(q.id, opt)}
                      data-ocid={`survey.choice.${idx + 1}`}
                      className="accent-primary h-4 w-4"
                    />
                    <span className="text-sm text-foreground group-hover:text-primary transition-colors">
                      {opt}
                    </span>
                  </label>
                );
              })}
            </div>
          )}

          {q.questionType === QuestionType.rating && (
            <RatingInput
              value={answers[String(q.id)] ?? ""}
              onChange={(v) => setAnswer(q.id, v)}
            />
          )}
        </div>
      ))}

      <div className="flex items-center gap-3 pt-2">
        <Button
          type="submit"
          disabled={submitMutation.isPending}
          data-ocid="survey.submit_button"
        >
          {submitMutation.isPending ? "Submitting…" : "Submit Response"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onClose}
          data-ocid="survey.cancel_button"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

// ─── Survey card ──────────────────────────────────────────────────────────────
function SurveyCard({ survey, index }: { survey: Survey; index: number }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <Card
      data-ocid={`surveys.item.${index}`}
      className="overflow-hidden transition-smooth hover:shadow-elevated"
    >
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-base font-semibold text-foreground leading-snug truncate">
              {survey.title}
            </CardTitle>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {survey.description}
            </p>
          </div>
          <Badge variant="secondary" className="shrink-0 text-xs">
            <MapPin className="h-3 w-3 mr-1" />
            {survey.area}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="pt-0 space-y-4">
        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" />
            {survey.questions.length} question
            {survey.questions.length !== 1 ? "s" : ""}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {formatDate(survey.createdAt)}
          </span>
        </div>

        {/* Toggle button */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setExpanded((v) => !v)}
          data-ocid={`surveys.fill_button.${index}`}
          className="w-full justify-between"
        >
          <span>{expanded ? "Hide Form" : "Fill Out Survey"}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" />
          ) : (
            <ChevronDown className="h-4 w-4" />
          )}
        </Button>

        {/* Inline form */}
        {expanded && (
          <div className="border-t border-border pt-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <ResponseForm survey={survey} onClose={() => setExpanded(false)} />
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SurveysPage() {
  const { data: surveys = [], isLoading } = useSurveys();

  return (
    <div data-ocid="surveys.page" className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground font-display">
            Community Surveys
          </h2>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Collect field data and community feedback
          </p>
        </div>
        <Button asChild data-ocid="surveys.create_button">
          <Link to="/surveys/new">
            <Plus className="h-4 w-4 mr-1.5" />
            Create Survey
          </Link>
        </Button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div
          data-ocid="surveys.loading_state"
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="p-5 space-y-3">
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-9 w-full mt-2" />
            </Card>
          ))}
        </div>
      )}

      {/* Empty state */}
      {!isLoading && surveys.length === 0 && (
        <div
          data-ocid="surveys.empty_state"
          className="flex flex-col items-center justify-center py-20 gap-4 text-center"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center">
            <Users className="h-8 w-8 text-muted-foreground" />
          </div>
          <div>
            <p className="text-lg font-semibold text-foreground">
              No surveys yet
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Create your first survey to start collecting community data.
            </p>
          </div>
          <Button asChild data-ocid="surveys.empty_create_button">
            <Link to="/surveys/new">
              <Plus className="h-4 w-4 mr-1.5" />
              Create Survey
            </Link>
          </Button>
        </div>
      )}

      {/* Survey grid */}
      {!isLoading && surveys.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {surveys.map((survey, i) => (
            <SurveyCard key={String(survey.id)} survey={survey} index={i + 1} />
          ))}
        </div>
      )}
    </div>
  );
}
