import type { Metadata } from "next";
import { DoctorsView } from "@/views/doctors";
import { getDict } from "@/i18n";

const t = getDict("ru");
export const metadata: Metadata = { title: t.meta.doctorsTitle, description: t.meta.doctorsDescription };

export default function Page() {
  return <DoctorsView t={t} />;
}
