import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/lib/prisma";

export default async function ClientsPage() {
  const { userId } = await auth();

  const user = await prisma.user.findUnique({
    where: { clerkId: userId! },
  });

  const clients = await prisma.client.findMany({
    where: { userId: user!.id },
    include: { proposals: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="space-y-6">
      <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
        Clients
      </h2>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {clients.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500 text-sm">
              No clients yet. Clients are added automatically when you create a
              proposal.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {clients.map((client) => (
              <div
                key={client.id}
                className="flex items-center justify-between p-4"
              >
                <div>
                  <p className="text-sm font-medium text-gray-900">
                    {client.name}
                  </p>
                  <p className="text-xs text-gray-500 mt-0.5">{client.email}</p>
                </div>
                <span className="text-xs text-gray-500">
                  {client.proposals.length} proposal
                  {client.proposals.length !== 1 ? "s" : ""}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
