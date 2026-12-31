import axiosClient from "../../../api/axiosClient";

export const flaggingSetApi = {
  getAllFlaggingConfigs: () => axiosClient.get("/patient/flagging-configs"),

  createFlaggingConfig: (data: unknown) =>
    axiosClient.post("/patient/flagging-configs/create", data),

  updateFlaggingConfig: (id: number, data: unknown) =>
    axiosClient.put(`/patient/flagging-configs/update/${id}`, data),

  applyFlags: (testOrderId: string, data: unknown) =>
    axiosClient.post(`/patient/flagging-configs/${testOrderId}/apply-flags`, data),

};
