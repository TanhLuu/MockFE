// src/features/patient/api/testOrderResultApi.ts

import axiosClient from "../../../api/axiosClient";

export interface SyncTestResultRequest {
  testOrderId: string;
  testName: string;
  value: string;
  referenceRange?: string;
  interpretation?: string;
  instrumentUsed?: string;
  flag?: string;
}

export const testOrderResultApi = {
  createResult: (data: {
    patientId: string;
    testOrderId: string;
    enteredBy?: string | null;
  }) => axiosClient.post("/patient/CreateResult", data),

  syncResult: (data: SyncTestResultRequest) =>
    axiosClient.post("/patient/result/sync", data),
};
