/* eslint-disable react-hooks/purity */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

// এভাবে করো
export default async function PublicProposalPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;

  const proposal = await prisma.proposal.findUnique({
    where: { publicToken: token },
    include: { client: true, user: true },
  });

  if (!proposal) notFound();

  // View count বাড়াও
  await prisma.proposal.update({
    where: { id: proposal.id },
    data: {
      viewCount: { increment: 1 },
      viewedAt: proposal.viewedAt ?? new Date(),
      status: proposal.status === "SENT" ? "VIEWED" : proposal.status,
    },
  });

  const content = proposal.content as any;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">PropFlow</h1>
          </div>
          <span className="text-xs px-3 py-1.5 rounded-full bg-green-100 text-green-700 font-medium">
            Valid for{" "}
            {proposal.validUntil
              ? Math.ceil(
                  (new Date(proposal.validUntil).getTime() - Date.now()) /
                    (1000 * 60 * 60 * 24),
                )
              : 30}{" "}
            days
          </span>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
        {/* Title */}
        <div>
          <h2 className="text-3xl font-semibold text-gray-900">
            {proposal.title}
          </h2>
          <p className="text-gray-500 mt-1">
            Prepared for {proposal.client.name}
          </p>
        </div>

        {/* Summary */}
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
          <p className="text-blue-800 leading-relaxed">{content.summary}</p>
        </div>

        {/* Sections */}
        <div className="space-y-4">
          {content.sections?.map((section: any, i: number) => (
            <div
              key={i}
              className="bg-white border border-gray-200 rounded-xl p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-3">
                {section.heading}
              </h3>
              <p className="text-gray-600 leading-relaxed">{section.content}</p>
            </div>
          ))}
        </div>

        {/* Total */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 flex justify-between items-center">
          <span className="text-gray-600">Total Investment</span>
          <span className="text-3xl font-semibold text-gray-900">
            ${Number(proposal.totalAmount).toLocaleString()}
          </span>
        </div>

        {/* Sign Button */}
        {proposal.status !== "SIGNED" ? (
          <div className="bg-white border border-gray-200 rounded-xl p-6 text-center">
            <h3 className="font-semibold text-gray-900 mb-2">
              Ready to proceed?
            </h3>
            <p className="text-sm text-gray-500 mb-4">
              By signing, you agree to the terms outlined in this proposal.
            </p>
            <a
              href={`/p/${token}/sign`}
              className="inline-block bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-gray-800"
            >
              Sign & Accept Proposal
            </a>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
            <p className="text-green-700 font-medium">
              ✓ This proposal has been signed
            </p>
            <p className="text-sm text-green-600 mt-1">
              Signed on {new Date(proposal.signedAt!).toLocaleDateString()}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
