"use client";

import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Badge from "@/components/Badge";
import { useState } from "react";

export default function CompliancePage() {
  const [actionText, setActionText] = useState("");
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const resetCompliance = () => {
    setActionText("");
    setResult(null);
  };

  const checkCompliance = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/compliance/check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actionText }),
      });
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error("Compliance check failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const getVariant = (classification: string) => {
    switch (classification) {
      case "ALLOWED":
        return "success";
      case "RISKY":
        return "warning";
      case "PROHIBITED":
        return "danger";
      default:
        return "default";
    }
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Compliance Guardrails</h1>
            <p className="text-gray-400 mt-2">
              Check actions against NCAA, FIBA, and league rules before you act
            </p>
          </div>
          {(actionText || result) && (
            <button
              onClick={resetCompliance}
              className="px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-500 transition font-semibold"
            >
              ← Clear
            </button>
          )}
        </div>

        <Card title="Action Checker">
          <p className="text-sm text-gray-400 mb-4">
            Describe what you're planning to do, and we'll check it against compliance rules.
          </p>
          <textarea
            className="w-full h-32 p-4 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange placeholder-gray-500"
            placeholder="Describe the action you want to check (e.g., 'Take a potential client to dinner')..."
            value={actionText}
            onChange={(e) => setActionText(e.target.value)}
          />
          <button
            onClick={checkCompliance}
            disabled={!actionText || loading}
            className="w-full bg-gradient-to-r from-agent-orange to-red-600 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Checking..." : "Check Compliance"}
          </button>
        </Card>

        {result && (
          <>
            <div
              className={`p-6 rounded-lg border-2 ${
                result.classification === "ALLOWED"
                  ? "bg-green-500/10 border-green-500/50"
                  : result.classification === "RISKY"
                  ? "bg-amber-500/10 border-amber-500/50"
                  : "bg-red-500/10 border-red-500/50"
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <Badge variant={getVariant(result.classification)}>
                  {result.classification}
                </Badge>
                <h3 className="text-2xl font-bold text-white">Compliance Check Result</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                    <span className="text-xl">📋</span> Analysis:
                  </h4>
                  <p className="text-gray-300 leading-relaxed">{result.reason}</p>
                </div>

                {result.rulesApplied && result.rulesApplied.length > 0 && (
                  <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg">
                    <h4 className="font-semibold text-white mb-2 flex items-center gap-2">
                      <span className="text-xl">⚖️</span> Applicable Rules:
                    </h4>
                    <ul className="space-y-1">
                      {result.rulesApplied.map((rule: string, idx: number) => (
                        <li key={idx} className="text-gray-300 text-sm flex items-start gap-2">
                          <span className="text-agent-orange mt-1">•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {result.saferAlternative && (
                  <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                    <h4 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                      <span className="text-xl">💡</span> Recommended Approach:
                    </h4>
                    <p className="text-gray-300 leading-relaxed">{result.saferAlternative}</p>
                  </div>
                )}
              </div>
            </div>

            <Card title="Common Compliance Areas">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">NCAA Rules</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Amateurism requirements</li>
                    <li>• Permissible benefits</li>
                    <li>• Agent certification</li>
                  </ul>
                </div>
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">FIBA Regulations</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• International transfer rules</li>
                    <li>• Agent licensing</li>
                    <li>• Contract requirements</li>
                  </ul>
                </div>
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">League Rules</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Collective bargaining agreements</li>
                    <li>• Salary cap compliance</li>
                    <li>• Agent registration</li>
                  </ul>
                </div>
                <div className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                  <h4 className="font-semibold text-white mb-2">Best Practices</h4>
                  <ul className="text-sm text-gray-400 space-y-1">
                    <li>• Document all communications</li>
                    <li>• Maintain transparency</li>
                    <li>• Consult legal counsel</li>
                  </ul>
                </div>
              </div>
            </Card>
          </>
        )}
      </div>
    </AppShell>
  );
}
