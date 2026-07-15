import { apiClient } from "./client";
import { APP_CONFIG } from "@constants/config";
import { mockDelay } from "@services/mocks";
import { CvDocument } from "@/types";

export const cvService = {
  async save(draft: CvDocument): Promise<CvDocument> {
    if (APP_CONFIG.useMocks) return mockDelay(draft, 400);
    const { data } = await apiClient.put<CvDocument>(`/cv/${draft.id}`, draft);
    return data;
  },

  async list(): Promise<CvDocument[]> {
    if (APP_CONFIG.useMocks) return mockDelay([]);
    const { data } = await apiClient.get<CvDocument[]>("/cv");
    return data;
  },

  async generatePdf(cvId: string): Promise<{ url: string }> {
    if (APP_CONFIG.useMocks) {
      return mockDelay({ url: `https://mock.jobprep.app/cv/${cvId}.pdf` }, 2200);
    }
    const { data } = await apiClient.post(`/cv/${cvId}/pdf`);
    return data;
  },
};
