"use client";

import { useRouter } from "next/navigation";
import PageHasil from "@/components/organisms/PageHasil";
import { useLearning } from "@/context/LearningContext";

export default function HasilPage() {
  const router = useRouter();
  const { answers, setAnswers } = useLearning();

  const handleRetry = () => {
    setAnswers({});
    router.push("/");
  };

  return (
    <PageHasil 
      answers={answers} 
      onRetry={handleRetry} 
    />
  );
}
