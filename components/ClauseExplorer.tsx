"use client";

import { useState } from "react";
import { ClauseAnalysis, RiskLevel } from "@/lib/interactiveLessons";

interface ClauseExplorerProps {
  clauses: ClauseAnalysis[];
  onClauseExplored: (clauseId: string) => void;
}

export default function ClauseExplorer({ clauses, onClauseExplored }: ClauseExplorerProps) {
  const [selectedClause, setSelectedClause] = useState<ClauseAnalysis | null>(null);
  const [exploredClauses, setExploredClauses] = useState<Set<string>>(new Set());

  const handleClauseClick = (clause: ClauseAnalysis) => {
    setSelectedClause(clause);
    if (!exploredClauses.has(clause.id)) {
      setExploredClauses(new Set([...exploredClauses, clause.id]));
      onClauseExplored(clause.id);
    }
  };

  const getRiskColor = (risk: RiskLevel) => {
    switch (risk) {
      case "low":
        return "text-green-400 bg-green-500/10 border-green-500/30";
      case "medium":
        return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
      case "high":
        return "text-red-400 bg-red-500/10 border-red-500/30";
    }
  };

  const getRiskBadgeColor = (risk: RiskLevel) => {
    switch (risk) {
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/40";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/40";
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Clause List */}
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-white">📋 Contract Clauses</h3>
          <div className="text-sm text-gray-400">
            Explored: {exploredClauses.size}/{clauses.length}
          </div>
        </div>

        {clauses.map((clause) => (
          <div
            key={clause.id}
            onClick={() => handleClauseClick(clause)}
            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
              selectedClause?.id === clause.id
                ? getRiskColor(clause.riskLevel)
                : "bg-gray-800 border-gray-700 hover:border-gray-600"
            } ${exploredClauses.has(clause.id) ? "opacity-100" : "opacity-90"}`}
          >
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-white flex items-center gap-2">
                {exploredClauses.has(clause.id) && (
                  <span className="text-green-400">✓</span>
                )}
                {clause.title}
              </h4>
              <span
                className={`px-2 py-1 rounded text-xs font-medium border ${getRiskBadgeColor(
                  clause.riskLevel
                )}`}
              >
                {clause.riskLevel.toUpperCase()} RISK
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{clause.text}</p>
          </div>
        ))}
      </div>

      {/* Analysis Panel */}
      <div className="lg:col-span-1">
        {selectedClause ? (
          <div className="sticky top-4 bg-gray-800 border-2 border-gray-700 rounded-lg p-6 space-y-6">
            <div>
              <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                🔍 Clause Analysis
              </h3>
              <p className="text-sm text-gray-400">{selectedClause.title}</p>
            </div>

            {/* Plain English */}
            <div>
              <h4 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                💬 Plain English
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedClause.plainEnglish}
              </p>
            </div>

            {/* Risk Analysis */}
            <div>
              <h4 className="text-sm font-semibold text-orange-400 mb-2 flex items-center gap-2">
                ⚠️ Risk Analysis
              </h4>
              <div
                className={`p-3 rounded border ${getRiskBadgeColor(
                  selectedClause.riskLevel
                )} mb-2`}
              >
                <span className="font-medium">
                  {selectedClause.riskLevel.toUpperCase()} RISK
                </span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedClause.riskRationale}
              </p>
            </div>

            {/* Negotiation Angles */}
            <div>
              <h4 className="text-sm font-semibold text-purple-400 mb-2 flex items-center gap-2">
                🎯 Negotiation Angles
              </h4>
              <ul className="space-y-2">
                {selectedClause.negotiationAngles.map((angle, idx) => (
                  <li
                    key={idx}
                    className="text-sm text-gray-300 flex items-start gap-2"
                  >
                    <span className="text-purple-400 mt-1">→</span>
                    <span>{angle}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Real World Consequence */}
            <div>
              <h4 className="text-sm font-semibold text-red-400 mb-2 flex items-center gap-2">
                💥 Real-World Consequence
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed italic">
                {selectedClause.realWorldConsequence}
              </p>
            </div>

            {/* Senior Agent Perspective */}
            <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                🎓 Senior Agent Perspective
              </h4>
              <p className="text-sm text-gray-300 leading-relaxed">
                {selectedClause.seniorAgentPerspective}
              </p>
            </div>
          </div>
        ) : (
          <div className="sticky top-4 bg-gray-800 border-2 border-gray-700 rounded-lg p-6 text-center">
            <div className="text-6xl mb-4">👈</div>
            <h3 className="text-lg font-bold text-white mb-2">
              Select a Clause to Analyze
            </h3>
            <p className="text-sm text-gray-400">
              Click on any contract clause to see detailed analysis, risk assessment,
              and negotiation strategies.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
