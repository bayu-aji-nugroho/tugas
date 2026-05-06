"use client";

import { useRouter } from "next/navigation";
import PageVideo from "@/components/organisms/PageVideo";

export default function VideoPage() {
  const router = useRouter();

  return (
    <PageVideo 
      onPrev={() => router.push("/materi")} 
      onNext={() => router.push("/latihan")} 
    />
  );
}
