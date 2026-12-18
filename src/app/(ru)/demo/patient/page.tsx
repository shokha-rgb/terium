import type { Metadata } from "next";
import { PatientApp } from "@/demo/patient";
import { getDict } from "@/i18n";

const t = getDict("ru");
export const metadata: Metadata = { title: t.meta.demoTitle, robots: { index: false } };

export default function Page() {
  return <PatientApp lang="ru" prefix={""} />;
}
