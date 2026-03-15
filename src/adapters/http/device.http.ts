import type { CameraItem, DeviceItem } from "../../shared/types/smart-park";
import { httpClient } from "../../shared/api/httpClient";

export const deviceHttpAdapter = {
  getDevices() {
    return httpClient.get<DeviceItem[]>("/devices");
  },
  getCameras() {
    return httpClient.get<CameraItem[]>("/cameras");
  },
};
