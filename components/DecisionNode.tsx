"use client";

import { useState } from "react";
import { DecisionNode as DecisionNodeType, DecisionChoice } from "@/lib/interactiveLessons";

interface DecisionNodeProps {
  node: DecisionNodeType;
  onChoiceMade: (nodeId: string, choiceId: string, xpEarned: number) => void;
}

export default function DecisionNode({ node, onChoiceMade }: DecisionNodeProps) {
  const [selectedChoice, setSelectedChoice] = useState<DecisionChoice | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleChoiceSelect = (choice: DecisionChoice) => {
    setSelectedChoice(choice);
    setShowFeedback(true);
    onChoiceMade(node.id, choice.id, choice.xpReward);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case "low":
        return "border-green-500/50 bg-green-500/5";
      case "medium":
        return "border-yellow-500/50 bg-yellow-500/5";
      case "high":
        return "border-red-500/50 bg-red-500/5";
      default:
        return "border-gray-600 bg-gray-800";
    }
  };

  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case "low":
        return "bg-green-500/20 text-green-400 border-green-500/40";
      case "medium":
        return "bg-yellow-500/20 text-yellow-400 border-yellow-500/40";
      case "high":
        return "bg-red-500/20 text-red-400 border-red-500/40";
      default:
        return "bg-gray-700 text-gray-400";
    }
  };

  return (
    <div className="my-8 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 border-2 border-purple-500/30 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="text-3xl">🎯</div>
        <div>
          <h3 className="text-xl font-bold text-white">Decision Point</h3>
          <p className="text-sm text-purple-300">{node.scenario}</p>
        </div>
      </div>

      {/* Context */}
      <div className="bg-gray-900/50 border border-gray-700 rounded-lg p-4 mb-6">
        <p className="text-gray-300 leading-relaxed">{node.context}</p>
      </div>

      {/* Choices */}
      {!showFeedback ? (
        <div className="space-y-3">
          <p className="text-sm font-semibold text-cyan-400 mb-3">
            What's your strategic move?
          </p>
          {node.choices.map((choice) => (
            <button
              key={choice.id}
              onClick={() => handleChoiceSelect(choice)}
              className="w-full text-left p-4 bg-gray-800 border-2 border-gray-700 rounded-lg hover:border-purple-500 hover:bg-gray-750 transition-all group"
            >
              <div className="flex items-start gap-3">
                <span className="text-2xl group-hover:scale-110 transition-transform">
                  →
                </span>
                <span className="text-gray-200 group-hover:text-white transition-colors">
                  {choice.text}
                </span>
              </div>
            </button>
          ))}
        </div>
      ) : (
        selectedChoice && (
          <div className="space-y-4 animate-fadeIn">
            {/* Selected Choice */}
            <div className={`p-4 rounded-lg border-2 ${getRiskColor(selectedChoice.riskLevel)}`}>
              <div className="flex items-start justify-between mb-2">
                <h4 className="font-semibold text-white">Your Choice:</h4>
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskBadge(selectedChoice.riskLevel)}`}>
                  {selectedChoice.riskLevel.toUpperCase()} RISK
                </span>
              </div>
              <p className="text-gray-300">{selectedChoice.text}</p>
            </div>

            {/* XP Reward */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-3 flex items-center justify-between">
              <span className="text-cyan-400 font-semibold">XP Earned</span>
              <span className="text-2xl font-bold text-cyan-400">+{selectedChoice.xpReward}</span>
            </div>

            {/* Feedback Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Consequence */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-orange-400 mb-2 flex items-center gap-2">
                  📊 Consequence
                </h5>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedChoice.consequence}
                </p>
              </div>

              {/* Leverage Analysis */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-purple-400 mb-2 flex items-center gap-2">
                  ⚖️ Leverage Analysis
                </h5>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedChoice.leverageAnalysis}
                </p>
              </div>

              {/* Relationship Impact */}
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                  🤝 Relationship Impact
                </h5>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedChoice.relationshipImpact}
                </p>
              </div>

              {/* Senior Agent Comparison */}
              <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg p-4">
                <h5 className="text-sm font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                  🎓 Senior Agent Comparison
                </h5>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedChoice.seniorAgentComparison}
                </p>
              </div>
            </div>

            {/* Continue Button */}
            <button
              onClick={() => {
                setShowFeedback(false);
                setSelectedChoice(null);
              }}
              className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold rounded-lg hover:from-purple-500 hover:to-cyan-500 transition-all"
            >
              Continue Learning →
            </button>
          </div>
        )
      )}
    </div>
  );
}
