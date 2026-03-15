import { buildingService } from "./building.service";
import { deviceService } from "../device/device.service";
import { energyService } from "../energy/energy.service";
import type { BuildingWorkbenchSnapshot } from "../../shared/types/smart-park";

const suggestedLevelsByZone: Record<string, string[]> = {
  主候车厅: ["候车层", "夹层机房", "出站层"],
  进站安检区: ["进站层", "候车层"],
  检票闸机区: ["候车层", "站台层"],
  站台层设备区: ["站台层", "夹层机房"],
  出站通廊: ["出站层", "站台层"],
  机电机房区: ["夹层机房", "站台层", "候车层"],
};

export const buildingWorkbenchService = {
  async getBuildingWorkbench(): Promise<BuildingWorkbenchSnapshot> {
    const [zones, devices, cameras, energy] = await Promise.all([
      buildingService.getBuildings(),
      deviceService.getDevices(),
      deviceService.getCameras(),
      energyService.getEnergySnapshot(),
    ]);

    const energyRanking = [...zones].sort((left, right) => right.energyUse - left.energyUse);

    const enrichedZones = zones.map((zone) => {
      const zoneDevices = devices.filter((item) => item.zoneId === zone.id);
      const zoneCameras = cameras.filter((item) => item.zoneId === zone.id);
      const energyRank = energyRanking.findIndex((item) => item.id === zone.id) + 1;

      let summary = `当前设备可用率 ${zone.availabilityRate}% ，建议保持常规巡检频次。`;
      if (zone.status === "attention") {
        summary = `维护负载 ${zone.maintenanceLoad} 分，建议联动工单、模型和视频点位做重点收口。`;
      } else if (zone.status === "warning") {
        summary = `问题影响面积 ${zone.issueArea} 平方米，适合列入本周重点保障区域。`;
      }

      return {
        ...zone,
        onlineDeviceCount: zoneDevices.filter((item) => item.online).length,
        deviceCount: zoneDevices.length,
        cameraCount: zoneCameras.length,
        energyRank,
        suggestedLevels: suggestedLevelsByZone[zone.name] ?? [zone.level],
        summary,
      };
    });

    return {
      zones: enrichedZones,
      selectedZone: enrichedZones[0] ?? null,
      energyByZone: energy.byZone,
    };
  },
};
