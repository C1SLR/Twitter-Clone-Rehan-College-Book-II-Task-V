import { ComingSoon } from "@/components/layout/ComingSoon";

export default async function StatusPage({ params }: { params: Promise<{ username: string, id: string }> }) {
  const { username } = await params;
  return <ComingSoon title={`Tweet by @${username}`} />;
}
