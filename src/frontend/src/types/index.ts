import type {
  Answer,
  Assignment as BackendAssignment,
  CommunityNeed as BackendCommunityNeed,
  DashboardStats as BackendDashboardStats,
  Survey as BackendSurvey,
  SurveyResponse as BackendSurveyResponse,
  Volunteer as BackendVolunteer,
  CommunityNeedInput,
  SurveyInput,
  SurveyQuestion,
  SurveyResponseInput,
  VolunteerInput,
} from "../backend";
export {
  AssignmentStatus,
  NeedStatus,
  Priority,
  QuestionType,
  VolunteerStatus,
} from "../backend";
export type {
  SurveyQuestion,
  Answer,
  VolunteerInput,
  CommunityNeedInput,
  SurveyInput,
  SurveyResponseInput,
};

export type Volunteer = BackendVolunteer;
export type CommunityNeed = BackendCommunityNeed;
export type Assignment = BackendAssignment;
export type Survey = BackendSurvey;
export type SurveyResponse = BackendSurveyResponse;
export type DashboardStats = BackendDashboardStats;

export type NavItem = {
  label: string;
  path: string;
  icon: string;
};
