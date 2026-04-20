"use client";

import { useState, useEffect } from "react";
import { InteractiveLesson } from "@/lib/interactiveLessons";
import ClauseExplorer from "./ClauseExplorer";
import DecisionNode from "./DecisionNode";
import ReactMarkdown from "react-markdown";

interface InteractiveLessonViewerProps {
  lesson: InteractiveLesson;
  onComplete: (xpEarned: number, exploredClauses: string[], decisions: Record<string, string>) => void;
}

export default function InteractiveLessonViewer({ lesson, onComplete }: InteractiveLessonViewerProps) {
  const [exploredClauses, setExploredClauses] = useState<Set<string>>(new Set());
  const [decisions, setDecisions] = useState<Record<string, string>>({});
  const [totalXP, setTotalXP] = useState(0);
  const [currentSection, setCurrentSection] = useState<"content" | "clauses" | "decisions">("content");
  const [isCompleting, setIsCompleting] = useState(false);

  // Reset state when lesson changes
  useEffect(() => {
    setExploredClauses(new Set());
    setDecisions({});
    setTotalXP(0);
    setCurrentSection("content");
    setIsCompleting(false);
  }, [lesson.id]);

  const handleClauseExplored = (clauseId: string) => {
    setExploredClauses(new Set([...exploredClauses, clauseId]));
    setTotalXP(prev => prev + 10); // 10 XP per clause explored
  };

  const handleChoiceMade = (nodeId: string, choiceId: string, xpEarned: number) => {
    setDecisions({ ...decisions, [nodeId]: choiceId });
    setTotalXP(prev => prev + xpEarned);
  };

  const isLessonComplete = () => {
    const allClausesExplored = exploredClauses.size === lesson.clauses.length;
    const allDecisionsMade = Object.keys(decisions).length === lesson.decisionNodes.length;
    return allClausesExplored && allDecisionsMade;
  };

  const handleCompleteLesson = () => {
    if (isCompleting) return; // Prevent multiple clicks
    setIsCompleting(true);
    const finalXP = totalXP + lesson.xpReward;
    onComplete(finalXP, Array.from(exploredClauses), decisions);
  };

  const progress = {
    clauses: (exploredClauses.size / lesson.clauses.length) * 100,
    decisions: (Object.keys(decisions).length / lesson.decisionNodes.length) * 100,
  };

  return (
    <div className="space-y-6">
      {/* Lesson Header */}
      <div className="bg-gradient-to-br from-purple-900/30 to-cyan-900/30 border-2 border-purple-500/30 rounded-lg p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">{lesson.title}</h2>
            <p className="text-gray-300">{lesson.description}</p>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-cyan-400">{totalXP} XP</div>
            <p className="text-xs text-gray-400">Earned so far</p>
          </div>
        </div>

        {/* Progress Indicators */}
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Clauses Explored</span>
              <span className="text-sm font-semibold text-cyan-400">
                {exploredClauses.size}/{lesson.clauses.length}
              </span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-500 transition-all duration-500"
                style={{ width: `${progress.clauses}%` }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Decisions Made</span>
              <span className="text-sm font-semibold text-purple-400">
                {Object.keys(decisions).length}/{lesson.decisionNodes.length}
              </span>
            </div>
            <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all duration-500"
                style={{ width: `${progress.decisions}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2 border-b-2 border-gray-700">
        <button
          onClick={() => setCurrentSection("content")}
          className={`px-6 py-3 font-semibold transition-all ${
            currentSection === "content"
              ? "text-white border-b-2 border-cyan-500 -mb-0.5"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          📖 Lesson Content
        </button>
        <button
          onClick={() => setCurrentSection("clauses")}
          className={`px-6 py-3 font-semibold transition-all ${
            currentSection === "clauses"
              ? "text-white border-b-2 border-cyan-500 -mb-0.5"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          🔍 Clause Explorer
          {exploredClauses.size > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs rounded-full">
              {exploredClauses.size}
            </span>
          )}
        </button>
        <button
          onClick={() => setCurrentSection("decisions")}
          className={`px-6 py-3 font-semibold transition-all ${
            currentSection === "decisions"
              ? "text-white border-b-2 border-cyan-500 -mb-0.5"
              : "text-gray-400 hover:text-gray-300"
          }`}
        >
          🎯 Decision Points
          {Object.keys(decisions).length > 0 && (
            <span className="ml-2 px-2 py-0.5 bg-purple-500/20 text-purple-400 text-xs rounded-full">
              {Object.keys(decisions).length}
            </span>
          )}
        </button>
      </div>

      {/* Content Sections */}
      <div className="min-h-[500px]">
        {currentSection === "content" && (
          <div className="bg-gray-800 border-2 border-gray-700 rounded-lg p-8">
            <div className="prose prose-invert max-w-none">
              <ReactMarkdown>{lesson.content}</ReactMarkdown>
            </div>
            <div className="mt-8 p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
              <p className="text-sm text-cyan-300">
                💡 <strong>Next Steps:</strong> Explore the contract clauses and make strategic decisions to complete this lesson.
              </p>
            </div>
          </div>
        )}

        {currentSection === "clauses" && (
          <ClauseExplorer clauses={lesson.clauses} onClauseExplored={handleClauseExplored} />
        )}

        {currentSection === "decisions" && (
          <div className="space-y-6">
            {lesson.decisionNodes.map((node) => (
              <DecisionNode
                key={node.id}
                node={node}
                onChoiceMade={handleChoiceMade}
              />
            ))}
          </div>
        )}
      </div>

      {/* Complete Lesson Button */}
      {isLessonComplete() && (
        <div className="bg-gradient-to-r from-green-900/30 to-cyan-900/30 border-2 border-green-500/50 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                🎉 Lesson Complete!
              </h3>
              <p className="text-gray-300">
                You've explored all clauses and made all strategic decisions. Great work!
              </p>
            </div>
            <button
              onClick={handleCompleteLesson}
              disabled={isCompleting}
              className={`px-8 py-4 ${
                isCompleting 
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-green-600 to-cyan-600 hover:from-green-500 hover:to-cyan-500'
              } text-white font-bold rounded-lg transition-all text-lg`}
            >
              {isCompleting ? (
                <>
                  <span className="animate-pulse">Generating Next Lesson...</span>
                  <span className="ml-2">⏳</span>
                </>
              ) : (
                <>
                  Complete Lesson
                  <span className="ml-2 text-2xl">+{lesson.xpReward} XP</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
