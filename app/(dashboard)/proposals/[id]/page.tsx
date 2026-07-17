/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function ProposalDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const { userId } = await auth();

  const user = await prisma.user.findUnique({
    where: { clerkId: userId! },
  });

  const proposal = await prisma.proposal.findFirst({
    where: { id: params.id, userId: user!.id },
    include: { client: true },
  });

  if (!proposal) notFound();

  const content = proposal.content as any;

  return (
    <div className="w-full max-w-3xl mx-auto space-y-6 pb-20 md:pb-0">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
            {proposal.title}
          </h2>
          <p className="text-sm text-gray-500">
            Client: {proposal.client.name}
          </p>
        </div>
        <div className="flex gap-3">
          <span className="text-xs px-3 py-1.5 rounded-full bg-gray-100 text-gray-600 font-medium">
            {proposal.status}
          </span>
          <button className="px-4 py-2 text-sm bg-black text-white rounded-lg hover:bg-gray-800">
            Send to Client
          </button>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <p className="text-sm text-blue-800">{content.summary}</p>
      </div>

      <div className="space-y-4">
        {content.sections?.map((section: any, i: number) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-5"
          >
            <h3 className="text-sm font-semibold text-gray-900 mb-2">
              {section.heading}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              {section.content}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-5 flex justify-between items-center">
        <span className="text-sm text-gray-600">Total Investment</span>
        <span className="text-sm lg:text-2xl font-semibold text-gray-900">
          ${Number(proposal.totalAmount).toLocaleString()}
        </span>
      </div>
    </div>
  );
}
