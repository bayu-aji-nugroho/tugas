"use client";

import { useRouter } from "next/navigation";
import PageLatihan from "@/components/organisms/PageLatihan";
import { useLearning } from "@/context/LearningContext";

export default function LatihanPage() {
  const router = useRouter();
  const { answers, setAnswers } = useLearning();

  const handleSubmit = (finalAnswers: Record<number, string>) => {
    setAnswers(finalAnswers);
    router.push("/hasil");
  };

  return (
    <PageLatihan 
      onPrev={() => router.push("/video")} 
      onSubmit={handleSubmit}
      initialAnswers={answers}
    />
  );
}
