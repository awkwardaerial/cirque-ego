import { JoinByCodeClient } from "@/components/JoinByCodeClient";

export default async function JoinByCodePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  return <JoinByCodeClient code={code.toUpperCase()} />;
}
