import { prisma } from "@/lib/prisma";
import { headers } from "next/headers";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ token: string }> },
) {
  const { token } = await params;
  const { signature, signerName } = await req.json();
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") ?? "unknown";

  const proposal = await prisma.proposal.findUnique({
    where: { publicToken: token },
  });

  if (!proposal) return new Response("Not found", { status: 404 });
  if (proposal.status === "SIGNED") {
    return new Response("Already signed", { status: 400 });
  }

  await prisma.proposal.update({
    where: { publicToken: token },
    data: {
      status: "SIGNED",
      signedAt: new Date(),
      signature,
      signerName,
      signerIp: ip,
    },
  });

  return Response.json({ success: true });
}
