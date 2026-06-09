
import { serve } from "akanjs/service";

export class ZxcasddService extends serve("zxcasdd" as const, { serverMode: "batch" }, () => ({})) {}
