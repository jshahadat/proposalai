import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function DashboardPage() {
  const { userId } = await auth();

  const user = await prisma.user.findUnique({
    where: { clerkId: userId! },
    include: {
      proposals: true,
      clients: true,
    },
  });

  const stats = {
    total: user?.proposals.length ?? 0,
    sent: user?.proposals.filter((p) => p.status === "SENT").length ?? 0,
    signed: user?.proposals.filter((p) => p.status === "SIGNED").length ?? 0,
    clients: user?.clients.length ?? 0,
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
          Dashboard
        </h2>
        <p className="text-sm text-gray-500">Welcome back, {user?.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Total Proposals
          </p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {stats.total}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">Sent</p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {stats.sent}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Signed
          </p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {stats.signed}
          </p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <p className="text-xs text-gray-500 uppercase tracking-wide">
            Clients
          </p>
          <p className="text-3xl font-semibold text-gray-900 mt-1">
            {stats.clients}
          </p>
        </div>
      </div>

      {/* Recent Proposals */}
      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-sm font-medium text-gray-900">
            Recent Proposals
          </h3>
          <Link
            href="/proposals/new"
            className="text-sm bg-black text-white px-3 py-1.5 rounded-lg hover:bg-gray-800"
          >
            + New Proposal
          </Link>
        </div>

        {user?.proposals.length === 0 ? (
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
            {user?.proposals.slice(0, 5).map((proposal) => (
              <div
                key={proposal.id}
                className="p-4 flex items-center justify-between"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {proposal.title}
                  </p>
                  <p className="text-xs text-gray-500">
                    ${proposal.totalAmount.toString()}
                  </p>
                </div>
                <span className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600">
                  {proposal.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
