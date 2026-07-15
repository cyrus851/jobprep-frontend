import { useMutation } from "@tanstack/react-query";
import { cvService } from "@services/api";
import { useCvBuilderStore } from "@store/cvBuilderStore";
import { CvDocument } from "@/types";

export function useSaveCv() {
  return useMutation({
    mutationFn: (draft: CvDocument) => cvService.save(draft),
  });
}

export function useGenerateCvPdf() {
  return useMutation({
    mutationFn: (cvId: string) => cvService.generatePdf(cvId),
  });
}

export function useCvDraft() {
  return useCvBuilderStore((s) => s.draft);
}
