import { useCallback, useEffect, useState } from "react";
import { useToast } from "@chakra-ui/react";
import { flaggingSetApi } from "../../patient/api/flaggingSetApi";
import { getErrorMessage } from "../../../utils/errorMessage";

export interface FlaggingSetConfig {
  configId: number;
  testName: string;
  lowThreshold?: number;
  highThreshold?: number;
  criticalThreshold?: number;
  version?: string;
  updatedAt?: string;
}

export interface UpsertFlaggingSetPayload {
  testName: string;
  lowThreshold?: number | null;
  highThreshold?: number | null;
  criticalThreshold?: number | null;
  version?: string;
}

const normalizeNumber = (value?: number | null) =>
  value === undefined || value === null || Number.isNaN(value)
    ? null
    : Number(value);

/** The API answers with the list itself or with the list inside `data`. */
const toConfigs = (body: unknown): FlaggingSetConfig[] => {
  const list = Array.isArray(body) ? body : (body as { data?: unknown })?.data;
  return Array.isArray(list) ? list : [];
};

export const useFlaggingSets = () => {
  const toast = useToast();
  const [configs, setConfigs] = useState<FlaggingSetConfig[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchConfigs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await flaggingSetApi.getAllFlaggingConfigs();
      setConfigs(toConfigs(res));
    } catch (err) {
      toast({
        title: "Lỗi tải dữ liệu",
        description:
          getErrorMessage(err, "Không thể tải danh sách cấu hình flagging."),
        status: "error",
        duration: 4000,
        isClosable: true,
      });
      setConfigs([]);
    } finally {
      setLoading(false);
    }
  }, [toast]);

  const createConfig = async (payload: UpsertFlaggingSetPayload) => {
    setSaving(true);
    try {
      await flaggingSetApi.createFlaggingConfig({
        ...payload,
        lowThreshold: normalizeNumber(payload.lowThreshold),
        highThreshold: normalizeNumber(payload.highThreshold),
        criticalThreshold: normalizeNumber(payload.criticalThreshold),
      });
      toast({
        title: "Thành công",
        description: "Đã tạo flagging set mới.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      await fetchConfigs();
    } catch (err) {
      toast({
        title: "Tạo thất bại",
        description:
          getErrorMessage(err, "Không thể tạo cấu hình flagging. Vui lòng thử lại."),
        status: "error",
        duration: 4000,
        isClosable: true,
      });
      throw err;
    } finally {
      setSaving(false);
    }
  };

  const updateConfig = async (
    configId: number,
    payload: UpsertFlaggingSetPayload
  ) => {
    setSaving(true);
    try {
      await flaggingSetApi.updateFlaggingConfig(configId, {
        ...payload,
        lowThreshold: normalizeNumber(payload.lowThreshold),
        highThreshold: normalizeNumber(payload.highThreshold),
        criticalThreshold: normalizeNumber(payload.criticalThreshold),
      });
      toast({
        title: "Thành công",
        description: "Đã cập nhật flagging set.",
        status: "success",
        duration: 3000,
        isClosable: true,
      });
      await fetchConfigs();
    } catch (err) {
      toast({
        title: "Cập nhật thất bại",
        description:
          getErrorMessage(err, "Không thể cập nhật cấu hình flagging."),
        status: "error",
        duration: 4000,
        isClosable: true,
      });
      throw err;
    } finally {
      setSaving(false);
    }
  };

  useEffect(() => {
    fetchConfigs();
  }, [fetchConfigs]);

  return {
    configs,
    loading,
    saving,
    fetchConfigs,
    createConfig,
    updateConfig,
  };
};



