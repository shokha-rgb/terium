import type { Metadata } from "next";
import { PrivacyView } from "@/views/privacy";
import { getDict } from "@/i18n";

const t = getDict("kk");
export const metadata: Metadata = { title: t.meta.privacyTitle };

export default function Page() {
  return <PrivacyView t={t} />;
}
