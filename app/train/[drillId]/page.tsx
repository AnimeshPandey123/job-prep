import type { Metadata } from "next";
import { Suspense } from "react";
import { TrainingGround } from "@/components/training-ground";

export const metadata: Metadata = {
  title: "Round",
};

export default function TrainPage({ params }: PageProps<"/train/[drillId]">) {
  return (
    <Suspense fallback={<p className="px-5 py-16 text-muted md:px-8">Opening the round…</p>}>
      <TrainRound params={params} />
    </Suspense>
  );
}

async function TrainRound({ params }: Pick<PageProps<"/train/[drillId]">, "params">) {
  const { drillId } = await params;
  return <TrainingGround drillId={drillId} />;
}
