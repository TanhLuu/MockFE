// src/features/patient/hooks/useTestOrderResults.ts

import { useState } from "react";
import { useToast } from "@chakra-ui/react";
import { testOrderResultApi, type SyncTestResultRequest } from "../api/testOrderResultApi";
import { getErrorMessage } from "../../../utils/errorMessage";

export const useTestOrderResults = () => {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  const createTestOrderResult = async ({
    patientId,
    testOrderId,
  }: {
    patientId: string;
    testOrderId: string;
  }) => {
    setLoading(true);
    try {
      await testOrderResultApi.createResult({
        patientId,
        testOrderId,
      });

      toast({
        title: "Thành công",
        description: "Đã tạo kết quả xét nghiệm!",
        status: "success",
        duration: 2500,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: "Tạo thất bại",
        description:
          getErrorMessage(err, "Không thể tạo kết quả xét nghiệm."),
        status: "error",
        duration: 2500,
        isClosable: true,
      });

      throw err;
    } finally {
      setLoading(false);
    }
  };

  const syncTestResult = async (data: SyncTestResultRequest) => {
    setLoading(true);
    try {
      await testOrderResultApi.syncResult(data);
      toast({
        title: "Thành công",
        description: "Đồng bộ kết quả xét nghiệm thành công!",
        status: "success",
        duration: 2500,
        isClosable: true,
      });
    } catch (err) {
      toast({
        title: "Đồng bộ thất bại",
        description: getErrorMessage(err, "Không thể đồng bộ kết quả xét nghiệm."),
        status: "error",
        duration: 2500,
        isClosable: true,
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createTestOrderResult,
    syncTestResult,
  };
};
