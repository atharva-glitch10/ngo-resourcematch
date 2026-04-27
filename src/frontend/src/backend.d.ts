import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export type ResponseId = bigint;
export interface VolunteerInput {
    contact: string;
    name: string;
    availabilityHours: bigint;
    skills: Array<string>;
    location: string;
}
export type QuestionId = bigint;
export interface SurveyResponse {
    id: ResponseId;
    answers: Array<Answer>;
    submittedAt: Timestamp;
    surveyId: SurveyId;
    respondent: string;
}
export type VolunteerId = bigint;
export interface CommunityNeed {
    id: NeedId;
    status: NeedStatus;
    title: string;
    createdAt: Timestamp;
    description: string;
    deadline?: bigint;
    priority: Priority;
    requiredSkills: Array<string>;
    location: string;
}
export interface SurveyResponseInput {
    answers: Array<Answer>;
    surveyId: SurveyId;
    respondent: string;
}
export interface DashboardStats {
    totalVolunteers: bigint;
    openNeeds: bigint;
    assignmentsThisWeek: bigint;
    activeVolunteers: bigint;
    totalAssignments: bigint;
    totalNeeds: bigint;
    completedNeeds: bigint;
    assignedNeeds: bigint;
}
export type NeedId = bigint;
export interface SurveyQuestion {
    id: QuestionId;
    questionText: string;
    questionType: QuestionType;
    options?: Array<string>;
}
export interface Survey {
    id: SurveyId;
    title: string;
    area: string;
    createdAt: Timestamp;
    description: string;
    questions: Array<SurveyQuestion>;
}
export type AssignmentId = bigint;
export interface CommunityNeedInput {
    title: string;
    description: string;
    deadline?: bigint;
    priority: Priority;
    requiredSkills: Array<string>;
    location: string;
}
export type SurveyId = bigint;
export interface Volunteer {
    id: VolunteerId;
    status: VolunteerStatus;
    principal: Principal;
    contact: string;
    name: string;
    createdAt: Timestamp;
    availabilityHours: bigint;
    skills: Array<string>;
    location: string;
}
export interface SurveyInput {
    title: string;
    area: string;
    description: string;
    questions: Array<SurveyQuestion>;
}
export interface Assignment {
    id: AssignmentId;
    status: AssignmentStatus;
    assignedAt: Timestamp;
    estimatedCompletion?: bigint;
    needId: NeedId;
    matchScore: bigint;
    matchReason: string;
    volunteerId: VolunteerId;
}
export interface Answer {
    answer: string;
    questionId: QuestionId;
}
export enum AssignmentStatus {
    active = "active",
    completed = "completed"
}
export enum NeedStatus {
    assigned = "assigned",
    open = "open",
    completed = "completed"
}
export enum Priority {
    low = "low",
    high = "high",
    critical = "critical",
    medium = "medium"
}
export enum QuestionType {
    text = "text",
    multipleChoice = "multipleChoice",
    rating = "rating"
}
export enum VolunteerStatus {
    active = "active",
    inactive = "inactive"
}
export interface backendInterface {
    addCommunityNeed(input: CommunityNeedInput): Promise<CommunityNeed>;
    addVolunteer(input: VolunteerInput): Promise<Volunteer>;
    completeAssignment(id: AssignmentId): Promise<boolean>;
    createSurvey(input: SurveyInput): Promise<Survey>;
    deleteCommunityNeed(id: NeedId): Promise<boolean>;
    getAssignments(): Promise<Array<Assignment>>;
    getCommunityNeeds(): Promise<Array<CommunityNeed>>;
    getDashboardStats(): Promise<DashboardStats>;
    getSurveyResponses(surveyId: SurveyId): Promise<Array<SurveyResponse>>;
    getSurveys(): Promise<Array<Survey>>;
    getVolunteers(): Promise<Array<Volunteer>>;
    runMatching(): Promise<Array<Assignment>>;
    submitSurveyResponse(input: SurveyResponseInput): Promise<SurveyResponse>;
    updateCommunityNeed(id: NeedId, input: CommunityNeedInput): Promise<boolean>;
    updateVolunteer(id: VolunteerId, input: VolunteerInput): Promise<boolean>;
    updateVolunteerStatus(id: VolunteerId, status: VolunteerStatus): Promise<boolean>;
}
