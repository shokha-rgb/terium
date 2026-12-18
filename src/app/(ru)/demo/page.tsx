import type { Metadata } from "next";
import { DemoHub } from "@/demo/hub";
import { getDict } from "@/i18n";

const t = getDict("ru");
export const metadata: Metadata = { title: t.meta.demoTitle, robots: { index: false } };

export default function Page() {
  return <DemoHub lang="ru" prefix={""} />;
}
