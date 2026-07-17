import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function ProposalsPage() {
  const { userId } = await auth();

  const user = await prisma.user.findUnique({
    where: { clerkId: userId! },
  });

  const proposals = await prisma.proposal.findMany({
    where: { userId: user!.id },
    include: { client: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
          Proposals
        </h2>
        <Link
          href="/proposals/new"
          className="bg-black text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800"
        >
          + New Proposal
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {proposals.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 text-sm">No proposals yet.</p>
            <Link
              href="/proposals/new"
              className="mt-3 inline-block text-sm text-blue-600 hover:underline"
            >
              Create your first proposal →
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {proposals.map((proposal) => (
              <Link
                key={proposal.id}
                href={`/proposals/${proposal.id}`}
                className="flex items-center justify-between p-4 hover:bg-gray-50"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {proposal.title}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {proposal.client.name} · $
                    {Number(proposal.totalAmount).toLocaleString()}
                  </p>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full font-medium ${
                    proposal.status === "SIGNED"
                      ? "bg-green-100 text-green-700"
                      : proposal.status === "VIEWED"
                        ? "bg-blue-100 text-blue-700"
                        : proposal.status === "SENT"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-600"
                  }`}
                >
                  {proposal.status}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
