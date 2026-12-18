import ru from "./ru";
import kk from "./kk";
import type { Dict } from "./ru";

export type Lang = "ru" | "kk";
export type { Dict };

export function getDict(lang: Lang): Dict {
  return lang === "kk" ? kk : ru;
}
