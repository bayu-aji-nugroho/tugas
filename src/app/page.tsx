"use client";

import { useRouter } from "next/navigation";
import PageCover from "@/components/organisms/PageCover";

export default function HomePage() {
  const router = useRouter();

  return <PageCover onNext={() => router.push("/materi")} />;
}
