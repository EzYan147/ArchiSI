import { cimHttpAdapter } from "../../adapters/http/cim.http";
import { cimMockAdapter } from "../../adapters/mock/cim.mock";
import { resolveAdapter } from "../../shared/api/dataSource";

type CimAdapter = typeof cimMockAdapter;

const adapter: CimAdapter = resolveAdapter(cimMockAdapter, cimHttpAdapter, "CIM");

export const cimService = {
  getCimSnapshot() {
    return adapter.getCimSnapshot();
  },
};
