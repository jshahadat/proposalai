import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });
  if (!user) return new Response("User not found", { status: 404 });

  const { title, summary, sections, totalAmount, clientName } =
    await req.json();

  // Client খোঁজো অথবা বানাও
  let client = await prisma.client.findFirst({
    where: { userId: user.id, name: clientName },
  });

  if (!client) {
    client = await prisma.client.create({
      data: {
        name: clientName,
        email: `${clientName.toLowerCase().replace(/\s/g, "")}@client.com`,
        userId: user.id,
      },
    });
  }

  const proposal = await prisma.proposal.create({
    data: {
      title,
      content: { summary, sections },
      totalAmount,
      userId: user.id,
      clientId: client.id,
    },
  });

  return Response.json(proposal);
}

export async function GET(req: Request) {
  const { userId } = await auth();
  if (!userId) return new Response("Unauthorized", { status: 401 });

  const user = await prisma.user.findUnique({
    where: { clerkId: userId },
  });
  if (!user) return new Response("User not found", { status: 404 });

  const proposals = await prisma.proposal.findMany({
    where: { userId: user.id },
    include: { client: true },
    orderBy: { createdAt: "desc" },
  });

  return Response.json(proposals);
}
