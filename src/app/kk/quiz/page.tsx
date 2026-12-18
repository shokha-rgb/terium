import type { Metadata } from "next";
import { QuizView } from "@/views/quiz";
import { getDict } from "@/i18n";

const t = getDict("kk");
export const metadata: Metadata = { title: t.meta.quizTitle, description: t.meta.quizDescription };

export default function Page() {
  return (
    <section className="px-5 py-10 md:py-20">
      <QuizView lang="kk" />
    </section>
  );
}
