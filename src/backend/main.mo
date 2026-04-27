import List "mo:core/List";
import T "types/resource-allocation-types";
import ResourceAllocationApi "mixins/resource-allocation-api";

actor {
  let volunteers = List.empty<T.Volunteer>();
  let needs = List.empty<T.CommunityNeed>();
  let assignments = List.empty<T.Assignment>();
  let surveys = List.empty<T.Survey>();
  let responses = List.empty<T.SurveyResponse>();

  include ResourceAllocationApi(
    volunteers,
    needs,
    assignments,
    surveys,
    responses,
  );
};
