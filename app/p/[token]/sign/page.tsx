"use client";

import { useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function SignPage() {
  const params = useParams();
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [signerName, setSignerName] = useState("");
  const [loading, setLoading] = useState(false);
  const [signed, setSigned] = useState(false);

  function startDrawing(e: React.MouseEvent<HTMLCanvasElement>) {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const rect = canvas.getBoundingClientRect();
    ctx.beginPath();
    ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    setIsDrawing(true);
  }

  function draw(e: React.MouseEvent<HTMLCanvasElement>) {
    if (!isDrawing) return;
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    const rect = canvas.getBoundingClientRect();
    ctx.lineWidth = 2;
    ctx.lineCap = "round";
    ctx.strokeStyle = "#000";
    ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
    ctx.stroke();
  }

  function stopDrawing() {
    setIsDrawing(false);
  }

  function clearCanvas() {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  async function submitSignature() {
    if (!signerName.trim()) {
      alert("Please enter your name");
      return;
    }

    const canvas = canvasRef.current!;
    const signature = canvas.toDataURL("image/png");

    setLoading(true);
    try {
      const res = await fetch(`/api/sign/${params.token}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ signature, signerName }),
      });

      if (res.ok) {
        setSigned(true);
        setTimeout(() => {
          router.push(`/p/${params.token}`);
        }, 2000);
      }
    } catch (err) {
      alert("Failed to submit signature");
    } finally {
      setLoading(false);
    }
  }

  if (signed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
            Proposal Signed!
          </h2>
          <p className="text-gray-500 mt-2">Redirecting you back...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl border border-gray-200 p-8 w-full max-w-lg space-y-6">
        <div>
          <h2 className="text-sm lg:text-2xl font-semibold text-gray-900">
            Sign Proposal
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Please sign below to accept this proposal
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Your full name"
            value={signerName}
            onChange={(e) => setSignerName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-sm font-medium text-gray-700">
              Signature
            </label>
            <button
              onClick={clearCanvas}
              className="text-xs text-gray-500 hover:text-gray-700"
            >
              Clear
            </button>
          </div>
          <canvas
            ref={canvasRef}
            width={440}
            height={160}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="w-full border-2 border-dashed border-gray-300 rounded-lg cursor-crosshair bg-gray-50"
          />
          <p className="text-xs text-gray-400 mt-1">
            Draw your signature above
          </p>
        </div>

        <button
          onClick={submitSignature}
          disabled={loading || !signerName}
          className="w-full bg-black text-white py-3 rounded-lg font-medium hover:bg-gray-800 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit Signature"}
        </button>
      </div>
    </div>
  );
}
