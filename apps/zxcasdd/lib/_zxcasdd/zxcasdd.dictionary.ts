
import { serviceDictionary } from "akanjs/dictionary";

import type { ZxcasddEndpoint } from "./zxcasdd.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<ZxcasddEndpoint>((fn) => ({}))
  .translate({});
