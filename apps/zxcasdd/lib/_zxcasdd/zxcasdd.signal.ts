
import { endpoint, internal } from "akanjs/signal";

import * as srv from "../srv";

export class ZxcasddInternal extends internal(srv.zxcasdd, () => ({})) {}

export class ZxcasddEndpoint extends endpoint(srv.zxcasdd, () => ({})) {}
  