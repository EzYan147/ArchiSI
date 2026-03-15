import { deviceHttpAdapter } from "../../adapters/http/device.http";
import { deviceMockAdapter } from "../../adapters/mock/device.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type DeviceAdapter = typeof deviceMockAdapter;

const adapter: DeviceAdapter = resolveAdapter(deviceMockAdapter, deviceHttpAdapter, "DEVICE");

export const deviceService = {
  getDevices() {
    return adapter.getDevices();
  },
  getCameras() {
    return adapter.getCameras();
  },
};
