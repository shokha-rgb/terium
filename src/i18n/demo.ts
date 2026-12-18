import demoRu from "./demo-ru";
import demoKk from "./demo-kk";
import type { DemoDict } from "./demo-ru";

export type { DemoDict };
export function getDemoDict(lang: "ru" | "kk"): DemoDict {
  return lang === "kk" ? demoKk : demoRu;
}
