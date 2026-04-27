import List "mo:core/List";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Common "../types/common";
import T "../types/resource-allocation-types";

module {
  // ── Volunteer helpers ──────────────────────────────────────────────────────
  public func addVolunteer(
    volunteers : List.List<T.Volunteer>,
    nextId : Nat,
    caller : Principal,
    input : T.VolunteerInput,
  ) : T.Volunteer {
    let volunteer : T.Volunteer = {
      id = nextId;
      principal = caller;
      name = input.name;
      contact = input.contact;
      skills = input.skills;
      availabilityHours = input.availabilityHours;
      location = input.location;
      status = #active;
      createdAt = Time.now();
    };
    volunteers.add(volunteer);
    volunteer;
  };

  public func updateVolunteer(
    volunteers : List.List<T.Volunteer>,
    id : Common.VolunteerId,
    input : T.VolunteerInput,
  ) : Bool {
    let found = volunteers.findIndex(func(v : T.Volunteer) : Bool { v.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        let existing = volunteers.at(idx);
        volunteers.put(
          idx,
          {
            existing with
            name = input.name;
            contact = input.contact;
            skills = input.skills;
            availabilityHours = input.availabilityHours;
            location = input.location;
          },
        );
        true;
      };
    };
  };

  public func updateVolunteerStatus(
    volunteers : List.List<T.Volunteer>,
    id : Common.VolunteerId,
    status : T.VolunteerStatus,
  ) : Bool {
    let found = volunteers.findIndex(func(v : T.Volunteer) : Bool { v.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        let existing = volunteers.at(idx);
        volunteers.put(idx, { existing with status });
        true;
      };
    };
  };

  // ── CommunityNeed helpers ──────────────────────────────────────────────────
  public func addCommunityNeed(
    needs : List.List<T.CommunityNeed>,
    nextId : Nat,
    input : T.CommunityNeedInput,
  ) : T.CommunityNeed {
    let need : T.CommunityNeed = {
      id = nextId;
      title = input.title;
      description = input.description;
      priority = input.priority;
      requiredSkills = input.requiredSkills;
      location = input.location;
      deadline = input.deadline;
      status = #open;
      createdAt = Time.now();
    };
    needs.add(need);
    need;
  };

  public func updateCommunityNeed(
    needs : List.List<T.CommunityNeed>,
    id : Common.NeedId,
    input : T.CommunityNeedInput,
  ) : Bool {
    let found = needs.findIndex(func(n : T.CommunityNeed) : Bool { n.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        let existing = needs.at(idx);
        needs.put(
          idx,
          {
            existing with
            title = input.title;
            description = input.description;
            priority = input.priority;
            requiredSkills = input.requiredSkills;
            location = input.location;
            deadline = input.deadline;
          },
        );
        true;
      };
    };
  };

  public func deleteCommunityNeed(
    needs : List.List<T.CommunityNeed>,
    id : Common.NeedId,
  ) : Bool {
    let found = needs.findIndex(func(n : T.CommunityNeed) : Bool { n.id == id and n.status == #open });
    switch (found) {
      case null { false };
      case (?idx) {
        ignore idx;
        // Shift elements left by rebuilding from filtered list
        let filtered = needs.filter(func(n : T.CommunityNeed) : Bool { n.id != id or n.status != #open });
        needs.clear();
        needs.append(filtered);
        true;
      };
    };
  };

  // ── Matching algorithm ─────────────────────────────────────────────────────
  /// Score = 50 base + 30 if location matches + 20 per matching skill (cap 100).
  /// Eligible: active volunteer, not on active assignment already.
  public func runMatching(
    volunteers : List.List<T.Volunteer>,
    needs : List.List<T.CommunityNeed>,
    assignments : List.List<T.Assignment>,
    nextId : Nat,
  ) : [T.Assignment] {
    // Collect IDs of volunteers currently on active assignments
    let busyVolunteerIds = assignments
      .filter(func(a : T.Assignment) : Bool { a.status == #active })
      .map<T.Assignment, Common.VolunteerId>(func(a : T.Assignment) : Common.VolunteerId { a.volunteerId });

    let newAssignments = List.empty<T.Assignment>();
    var idCounter = nextId;

    // Track volunteers newly assigned in this run so we don't double-assign
    let newlyAssigned = List.empty<Common.VolunteerId>();

    needs.forEach(func(need : T.CommunityNeed) {
      if (need.status == #open) {
        // Find all eligible volunteers for this need
        var bestScore : Nat = 0;
        var bestVolunteer : ?T.Volunteer = null;

        volunteers.forEach(func(vol : T.Volunteer) {
          if (vol.status == #active) {
            // Not already on active assignment
            let isBusy = busyVolunteerIds.find(func(vid : Common.VolunteerId) : Bool { vid == vol.id }) != null;
            let isNewlyAssigned = newlyAssigned.find(func(vid : Common.VolunteerId) : Bool { vid == vol.id }) != null;
            if (not isBusy and not isNewlyAssigned) {
              var score : Nat = 50;
              // Location bonus
              if (vol.location == need.location) {
                score := score + 30;
              };
              // Skill match bonus (20 per skill, total capped at 100)
              let skillBonus = need.requiredSkills.foldLeft(
                0,
                func(acc : Nat, skill : Text) : Nat {
                  let hasSkill = vol.skills.find(func(s : Text) : Bool { s == skill }) != null;
                  if (hasSkill) { acc + 20 } else { acc };
                },
              );
              score := Nat.min(score + skillBonus, 100);

              if (score > bestScore) {
                bestScore := score;
                bestVolunteer := ?vol;
              };
            };
          };
        });

        switch (bestVolunteer) {
          case null {};
          case (?vol) {
            // Build match reason text
            let locMatch = vol.location == need.location;
            let matchedSkills = need.requiredSkills.filter(func(s : Text) : Bool {
              vol.skills.find(func(vs : Text) : Bool { vs == s }) != null
            });
            let skillText = if (matchedSkills.size() > 0) {
              "Skills: " # matchedSkills.foldLeft("", func(acc : Text, s : Text) : Text {
                if (acc == "") s else acc # ", " # s
              });
            } else { "No skill overlap" };
            let locText = if (locMatch) { "Location match. " } else { "" };
            let reason = locText # skillText;

            let assignment : T.Assignment = {
              id = idCounter;
              volunteerId = vol.id;
              needId = need.id;
              assignedAt = Time.now();
              matchScore = bestScore;
              matchReason = reason;
              estimatedCompletion = need.deadline;
              status = #active;
            };
            idCounter += 1;
            newAssignments.add(assignment);
            assignments.add(assignment);
            newlyAssigned.add(vol.id);

            // Mark need as assigned
            let needIdx = needs.findIndex(func(n : T.CommunityNeed) : Bool { n.id == need.id });
            switch (needIdx) {
              case null {};
              case (?idx) {
                let existingNeed = needs.at(idx);
                needs.put(idx, { existingNeed with status = #assigned });
              };
            };
          };
        };
      };
    });

    newAssignments.toArray();
  };

  // ── Assignment helpers ─────────────────────────────────────────────────────
  public func completeAssignment(
    assignments : List.List<T.Assignment>,
    needs : List.List<T.CommunityNeed>,
    id : Common.AssignmentId,
  ) : Bool {
    let found = assignments.findIndex(func(a : T.Assignment) : Bool { a.id == id });
    switch (found) {
      case null { false };
      case (?idx) {
        let existing = assignments.at(idx);
        assignments.put(idx, { existing with status = #completed });
        // Mark associated need as completed
        let needIdx = needs.findIndex(func(n : T.CommunityNeed) : Bool { n.id == existing.needId });
        switch (needIdx) {
          case null {};
          case (?nIdx) {
            let existingNeed = needs.at(nIdx);
            needs.put(nIdx, { existingNeed with status = #completed });
          };
        };
        true;
      };
    };
  };

  // ── Survey helpers ─────────────────────────────────────────────────────────
  public func createSurvey(
    surveys : List.List<T.Survey>,
    nextId : Nat,
    input : T.SurveyInput,
  ) : T.Survey {
    let survey : T.Survey = {
      id = nextId;
      title = input.title;
      description = input.description;
      area = input.area;
      questions = input.questions;
      createdAt = Time.now();
    };
    surveys.add(survey);
    survey;
  };

  public func submitSurveyResponse(
    responses : List.List<T.SurveyResponse>,
    nextId : Nat,
    input : T.SurveyResponseInput,
  ) : T.SurveyResponse {
    let response : T.SurveyResponse = {
      id = nextId;
      surveyId = input.surveyId;
      respondent = input.respondent;
      answers = input.answers;
      submittedAt = Time.now();
    };
    responses.add(response);
    response;
  };

  // ── Dashboard ──────────────────────────────────────────────────────────────
  public func getDashboardStats(
    volunteers : List.List<T.Volunteer>,
    needs : List.List<T.CommunityNeed>,
    assignments : List.List<T.Assignment>,
  ) : T.DashboardStats {
    let now = Time.now();
    // 7 days in nanoseconds
    let sevenDaysNs : Int = 7 * 24 * 60 * 60 * 1_000_000_000;
    let weekCutoff : Int = now - sevenDaysNs;

    let totalVolunteers = volunteers.size();
    let activeVolunteers = volunteers.filter(func(v : T.Volunteer) : Bool { v.status == #active }).size();

    let totalNeeds = needs.size();
    let openNeeds = needs.filter(func(n : T.CommunityNeed) : Bool { n.status == #open }).size();
    let assignedNeeds = needs.filter(func(n : T.CommunityNeed) : Bool { n.status == #assigned }).size();
    let completedNeeds = needs.filter(func(n : T.CommunityNeed) : Bool { n.status == #completed }).size();

    let totalAssignments = assignments.size();
    let assignmentsThisWeek = assignments.filter(func(a : T.Assignment) : Bool { a.assignedAt > weekCutoff }).size();

    {
      totalVolunteers;
      activeVolunteers;
      totalNeeds;
      openNeeds;
      assignedNeeds;
      completedNeeds;
      totalAssignments;
      assignmentsThisWeek;
    };
  };
};
