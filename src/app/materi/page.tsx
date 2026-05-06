"use client";

import { useRouter } from "next/navigation";
import PageMateri from "@/components/organisms/PageMateri";

export default function MateriPage() {
  const router = useRouter();

  return (
    <PageMateri 
      onPrev={() => router.push("/")} 
      onNext={() => router.push("/video")} 
    />
  );
}
