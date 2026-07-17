/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewProposalPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<"form" | "preview">("form");
  const [proposal, setProposal] = useState<any>(null);
  const [form, setForm] = useState({
    clientName: "",
    projectType: "",
    budget: "",
    scope: "",
  });

  async function generateProposal() {
    setLoading(true);
    try {
      const res = await fetch("/api/ai/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      setProposal(data.proposal);
      setStep("preview");
    } catch (err) {
      alert("Failed to generate proposal");
    } finally {
      setLoading(false);
    }
  }

  async function saveProposal() {
    setLoading(true);
    try {
      const res = await fetch("/api/proposals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...proposal,
          clientName: form.clientName,
        }),
      });
      const data = await res.json();
      router.push(`/proposals/${data.id}`);
    } catch (err) {
      alert("Failed to save proposal");
    } finally {
      setLoading(false);
    }
  }

  if (step === "preview" && proposal) {
    return (
      <div className="w-full max-w-3xl mx-auto space-y-6 pb-20 md:pb-0">
        <div className="flex items-center justify-between">
          <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
            {proposal.title}
          </h2>
          <div className="flex gap-3">
            <button
              onClick={() => setStep("form")}
              className="px-4 py-2 text-sm border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              ← Back
            </button>
            <button
              onClick={saveProposal}
              disabled={loading}
              className="px-4 py-2 text-sm bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Proposal"}
            </button>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <p className="text-sm text-blue-800">{proposal.summary}</p>
        </div>

        <div className="space-y-4">
          {proposal.sections.map((section: any, i: number) => (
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
            ${proposal.totalAmount.toLocaleString()}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-xl mx-auto pb-20 md:pb-0">
      <div className="mb-6">
        <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
          New Proposal
        </h2>
        <p className="text-sm text-gray-500">
          AI will generate a professional proposal in seconds
        </p>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Client Name
          </label>
          <input
            type="text"
            placeholder="e.g. Nexus Digital"
            value={form.clientName}
            onChange={(e) => setForm({ ...form, clientName: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Type
          </label>
          <input
            type="text"
            placeholder="e.g. Website Redesign, Mobile App, Brand Identity"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Budget (USD)
          </label>
          <input
            type="number"
            placeholder="e.g. 5000"
            value={form.budget}
            onChange={(e) => setForm({ ...form, budget: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Scope
          </label>
          <textarea
            rows={4}
            placeholder="Describe what needs to be done..."
            value={form.scope}
            onChange={(e) => setForm({ ...form, scope: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black resize-none"
          />
        </div>

        <button
          onClick={generateProposal}
          disabled={
            loading ||
            !form.clientName ||
            !form.projectType ||
            !form.budget ||
            !form.scope
          }
          className="w-full bg-black text-white py-2.5 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Generating with AI..." : "✨ Generate Proposal"}
        </button>
      </div>
    </div>
  );
}
