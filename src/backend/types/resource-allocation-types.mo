import Common "common";

module {
  // ── Volunteer ──────────────────────────────────────────────────────────────
  public type VolunteerStatus = { #active; #inactive };

  public type Volunteer = {
    id : Common.VolunteerId;
    principal : Principal;
    name : Text;
    contact : Text;
    skills : [Text];
    availabilityHours : Nat;
    location : Text;
    status : VolunteerStatus;
    createdAt : Common.Timestamp;
  };

  public type VolunteerInput = {
    name : Text;
    contact : Text;
    skills : [Text];
    availabilityHours : Nat;
    location : Text;
  };

  // ── CommunityNeed (task) ───────────────────────────────────────────────────
  public type Priority = { #critical; #high; #medium; #low };
  public type NeedStatus = { #open; #assigned; #completed };

  public type CommunityNeed = {
    id : Common.NeedId;
    title : Text;
    description : Text;
    priority : Priority;
    requiredSkills : [Text];
    location : Text;
    deadline : ?Int;
    status : NeedStatus;
    createdAt : Common.Timestamp;
  };

  public type CommunityNeedInput = {
    title : Text;
    description : Text;
    priority : Priority;
    requiredSkills : [Text];
    location : Text;
    deadline : ?Int;
  };

  // ── Assignment ─────────────────────────────────────────────────────────────
  public type AssignmentStatus = { #active; #completed };

  public type Assignment = {
    id : Common.AssignmentId;
    volunteerId : Common.VolunteerId;
    needId : Common.NeedId;
    assignedAt : Common.Timestamp;
    matchScore : Nat;
    matchReason : Text;
    estimatedCompletion : ?Int;
    status : AssignmentStatus;
  };

  // ── Survey ─────────────────────────────────────────────────────────────────
  public type QuestionType = { #text_; #multipleChoice; #rating };

  public type SurveyQuestion = {
    id : Common.QuestionId;
    questionText : Text;
    questionType : QuestionType;
    options : ?[Text];
  };

  public type Survey = {
    id : Common.SurveyId;
    title : Text;
    description : Text;
    area : Text;
    questions : [SurveyQuestion];
    createdAt : Common.Timestamp;
  };

  public type SurveyInput = {
    title : Text;
    description : Text;
    area : Text;
    questions : [SurveyQuestion];
  };

  // ── SurveyResponse ────────────────────────────────────────────────────────
  public type Answer = {
    questionId : Common.QuestionId;
    answer : Text;
  };

  public type SurveyResponse = {
    id : Common.ResponseId;
    surveyId : Common.SurveyId;
    respondent : Text;
    answers : [Answer];
    submittedAt : Common.Timestamp;
  };

  public type SurveyResponseInput = {
    surveyId : Common.SurveyId;
    respondent : Text;
    answers : [Answer];
  };

  // ── Dashboard ─────────────────────────────────────────────────────────────
  public type DashboardStats = {
    totalVolunteers : Nat;
    activeVolunteers : Nat;
    totalNeeds : Nat;
    openNeeds : Nat;
    assignedNeeds : Nat;
    completedNeeds : Nat;
    assignmentsThisWeek : Nat;
    totalAssignments : Nat;
  };
};
