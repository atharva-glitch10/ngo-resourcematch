import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  CommunityNeedInput,
  SurveyInput,
  SurveyResponseInput,
  VolunteerInput,
  VolunteerStatus,
} from "../backend";

function useBackendActor() {
  return useActor(createActor);
}

export function useVolunteers() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["volunteers"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVolunteers();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCommunityNeeds() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["communityNeeds"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCommunityNeeds();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAssignments() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["assignments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAssignments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useDashboardStats() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["dashboardStats"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getDashboardStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSurveys() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["surveys"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getSurveys();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSurveyResponses(surveyId: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["surveyResponses", surveyId?.toString()],
    queryFn: async () => {
      if (!actor || surveyId === null) return [];
      return actor.getSurveyResponses(surveyId);
    },
    enabled: !!actor && !isFetching && surveyId !== null,
  });
}

export function useAddVolunteer() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: VolunteerInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addVolunteer(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["volunteers"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useUpdateVolunteer() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: VolunteerInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateVolunteer(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["volunteers"] });
    },
  });
}

export function useUpdateVolunteerStatus() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: bigint; status: VolunteerStatus }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateVolunteerStatus(id, status);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["volunteers"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useAddCommunityNeed() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CommunityNeedInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCommunityNeed(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["communityNeeds"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useUpdateCommunityNeed() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, input }: { id: bigint; input: CommunityNeedInput }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.updateCommunityNeed(id, input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["communityNeeds"] });
    },
  });
}

export function useDeleteCommunityNeed() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.deleteCommunityNeed(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["communityNeeds"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
      qc.invalidateQueries({ queryKey: ["assignments"] });
    },
  });
}

export function useRunMatching() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.runMatching();
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["assignments"] });
      qc.invalidateQueries({ queryKey: ["communityNeeds"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useCompleteAssignment() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.completeAssignment(id);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["assignments"] });
      qc.invalidateQueries({ queryKey: ["communityNeeds"] });
      qc.invalidateQueries({ queryKey: ["dashboardStats"] });
    },
  });
}

export function useCreateSurvey() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: SurveyInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.createSurvey(input);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["surveys"] });
    },
  });
}

export function useSubmitSurveyResponse() {
  const { actor } = useBackendActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: SurveyResponseInput) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.submitSurveyResponse(input);
    },
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({
        queryKey: ["surveyResponses", vars.surveyId.toString()],
      });
    },
  });
}
