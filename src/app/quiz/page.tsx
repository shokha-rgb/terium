import type { Metadata } from "next";
import { Quiz } from "./quiz";

export const metadata: Metadata = {
  title: "Тест кожи · Terium",
  description: "6 вопросов, чтобы понять, пора ли к дерматологу.",
};

export default function QuizPage() {
  return (
    <section className="px-5 py-12 md:py-20">
      <Quiz />
    </section>
  );
}
