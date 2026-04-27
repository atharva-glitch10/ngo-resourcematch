import List "mo:core/List";
import Lib "../lib/resource-allocation";
import Common "../types/common";
import T "../types/resource-allocation-types";

mixin (
  volunteers : List.List<T.Volunteer>,
  needs : List.List<T.CommunityNeed>,
  assignments : List.List<T.Assignment>,
  surveys : List.List<T.Survey>,
  responses : List.List<T.SurveyResponse>,
) {
  var nextVolunteerId : Nat = 1;
  var nextNeedId : Nat = 1;
  var nextAssignmentId : Nat = 1;
  var nextSurveyId : Nat = 1;
  var nextResponseId : Nat = 1;

  // ── Volunteers ─────────────────────────────────────────────────────────────
  public shared ({ caller }) func addVolunteer(input : T.VolunteerInput) : async T.Volunteer {
    let vol = Lib.addVolunteer(volunteers, nextVolunteerId, caller, input);
    nextVolunteerId += 1;
    vol;
  };

  public query func getVolunteers() : async [T.Volunteer] {
    volunteers.toArray();
  };

  public shared ({ caller }) func updateVolunteer(
    id : Common.VolunteerId,
    input : T.VolunteerInput,
  ) : async Bool {
    Lib.updateVolunteer(volunteers, id, input);
  };

  public shared ({ caller }) func updateVolunteerStatus(
    id : Common.VolunteerId,
    status : T.VolunteerStatus,
  ) : async Bool {
    Lib.updateVolunteerStatus(volunteers, id, status);
  };

  // ── Community Needs ────────────────────────────────────────────────────────
  public shared ({ caller }) func addCommunityNeed(input : T.CommunityNeedInput) : async T.CommunityNeed {
    let need = Lib.addCommunityNeed(needs, nextNeedId, input);
    nextNeedId += 1;
    need;
  };

  public query func getCommunityNeeds() : async [T.CommunityNeed] {
    needs.toArray();
  };

  public shared ({ caller }) func updateCommunityNeed(
    id : Common.NeedId,
    input : T.CommunityNeedInput,
  ) : async Bool {
    Lib.updateCommunityNeed(needs, id, input);
  };

  public shared ({ caller }) func deleteCommunityNeed(id : Common.NeedId) : async Bool {
    Lib.deleteCommunityNeed(needs, id);
  };

  // ── Matching & Assignments ─────────────────────────────────────────────────
  public shared ({ caller }) func runMatching() : async [T.Assignment] {
    let newAssignments = Lib.runMatching(volunteers, needs, assignments, nextAssignmentId);
    nextAssignmentId += newAssignments.size();
    newAssignments;
  };

  public query func getAssignments() : async [T.Assignment] {
    assignments.toArray();
  };

  public shared ({ caller }) func completeAssignment(id : Common.AssignmentId) : async Bool {
    Lib.completeAssignment(assignments, needs, id);
  };

  // ── Surveys ────────────────────────────────────────────────────────────────
  public shared ({ caller }) func createSurvey(input : T.SurveyInput) : async T.Survey {
    let survey = Lib.createSurvey(surveys, nextSurveyId, input);
    nextSurveyId += 1;
    survey;
  };

  public query func getSurveys() : async [T.Survey] {
    surveys.toArray();
  };

  public shared func submitSurveyResponse(input : T.SurveyResponseInput) : async T.SurveyResponse {
    let resp = Lib.submitSurveyResponse(responses, nextResponseId, input);
    nextResponseId += 1;
    resp;
  };

  public query func getSurveyResponses(surveyId : Common.SurveyId) : async [T.SurveyResponse] {
    responses.filter(func(r : T.SurveyResponse) : Bool { r.surveyId == surveyId }).toArray();
  };

  // ── Dashboard ──────────────────────────────────────────────────────────────
  public query func getDashboardStats() : async T.DashboardStats {
    Lib.getDashboardStats(volunteers, needs, assignments);
  };
};
