"use client";

import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Badge from "@/components/Badge";
import { useState } from "react";

type Message = {
  role: "user" | "counterparty" | "coach";
  content: string;
  coaching?: {
    moveQuality: string;
    tacticsUsed: string[];
    strengths: string[];
    improvements: string[];
    tip: string;
  };
};

type DealState = {
  phase: string;
  relationshipScore: number;
  dealProgress: number;
};

export default function SimulatorPage() {
  const [selectedScenario, setSelectedScenario] = useState("rookie-nba-easy");
  const [difficulty, setDifficulty] = useState<"easy" | "medium" | "hard">("easy");
  const [counterpartyMode, setCounterpartyMode] = useState<"hardball" | "balanced" | "collaborative">("balanced");
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [userMessage, setUserMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [dealState, setDealState] = useState<DealState | null>(null);
  const [showCoaching, setShowCoaching] = useState(true);

  const resetSimulator = () => {
    setSessionId(null);
    setMessages([]);
    setUserMessage("");
    setDealState(null);
    setSelectedScenario("rookie-nba-easy");
    setDifficulty("easy");
    setCounterpartyMode("balanced");
  };

  const scenarios = [
    { id: "rookie-nba-easy", label: "NBA Rookie Deal", description: "Lottery pick negotiation", difficulty: "easy", sport: "🏀" },
    { id: "nil-deal-easy", label: "NIL Deal", description: "Regional brand partnership", difficulty: "easy", sport: "⭐" },
    { id: "rookie-nfl-medium", label: "NFL Rookie QB", description: "First round quarterback", difficulty: "medium", sport: "🏈" },
    { id: "overseas-hard", label: "EuroLeague Deal", description: "International contract", difficulty: "hard", sport: "🌍" },
  ];

  const startSimulation = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/sim/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "start",
          scenario: selectedScenario,
          difficulty,
          counterpartyMode,
          userId: "demo-user",
        }),
      });
      const data = await res.json();

      setSessionId(data.sessionId);
      setMessages([{ role: "counterparty", content: data.message.content }]);
      setDealState(data.dealState);
    } catch (error) {
      console.error("Failed to start negotiation:", error);
      alert("Failed to start negotiation. Please check your OpenAI API key in .env file.");
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    if (!userMessage.trim() || !sessionId) return;

    const newMessages: Message[] = [
      ...messages,
      { role: "user", content: userMessage },
    ];
    setMessages(newMessages);
    setUserMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/sim/negotiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "message",
          sessionId,
          userMessage,
        }),
      });
      const data = await res.json();

      setMessages([
        ...newMessages,
        { 
          role: "counterparty", 
          content: data.counterpartyMessage.content 
        },
        { 
          role: "coach", 
          content: data.coaching.tip,
          coaching: data.coaching
        },
      ]);
      setDealState(data.dealState);
    } catch (error) {
      console.error("Message failed:", error);
      alert("Failed to send message. Please check console for errors.");
    } finally {
      setLoading(false);
    }
  };

  const resetSimulation = () => {
    setSessionId(null);
    setMessages([]);
    setDealState(null);
    setUserMessage("");
  };

  return (
    <AppShell>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Negotiation Simulator</h1>
            <p className="text-gray-400 mt-2">
              Practice deal-making in realistic scenarios with AI-powered counterparties
            </p>
          </div>
          {sessionId && (
            <button
              onClick={resetSimulator}
              className="px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-500 transition font-semibold"
            >
              ← Start Over
            </button>
          )}
        </div>

        {!sessionId ? (
          <>
            <Card title="Choose Scenario">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {scenarios.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedScenario(s.id)}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition ${
                      selectedScenario === s.id
                        ? "border-agent-cyan bg-agent-cyan/10"
                        : "border-gray-700 hover:border-agent-cyan/50 bg-gray-800"
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-2xl">{s.sport}</span>
                      <div className="font-semibold text-white">{s.label}</div>
                      <Badge variant={s.difficulty === "easy" ? "success" : s.difficulty === "medium" ? "warning" : "danger"}>
                        {s.difficulty}
                      </Badge>
                    </div>
                    <div className="text-sm text-gray-400">{s.description}</div>
                  </button>
                ))}
              </div>
            </Card>

            <Card title="Negotiation Settings">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-white mb-2">Counterparty Personality</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: "hardball", label: "Hardball", desc: "Tough GM" },
                      { id: "balanced", label: "Balanced", desc: "Professional" },
                      { id: "collaborative", label: "Collaborative", desc: "Player-friendly" },
                    ].map((mode) => (
                      <button
                        key={mode.id}
                        onClick={() => setCounterpartyMode(mode.id as any)}
                        className={`p-3 rounded-lg border-2 transition ${
                          counterpartyMode === mode.id
                            ? "border-agent-orange bg-agent-orange/10"
                            : "border-gray-700 hover:border-agent-orange/50 bg-gray-800"
                        }`}
                      >
                        <div className="font-semibold text-white text-sm">{mode.label}</div>
                        <div className="text-xs text-gray-400 mt-1">{mode.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={startSimulation}
                  disabled={loading}
                  className="w-full bg-gradient-to-r from-agent-cyan to-agent-blue text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                >
                  {loading ? "Starting..." : "Start Negotiation"}
                </button>
              </div>
            </Card>
          </>
        ) : null}

        {sessionId && (
          <>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <h2 className="text-xl font-bold text-white">Active Negotiation</h2>
                {dealState && (
                  <div className="flex items-center gap-3">
                    <Badge variant="default">Phase: {dealState.phase}</Badge>
                    <Badge variant={dealState.relationshipScore > 3 ? "success" : dealState.relationshipScore < -3 ? "danger" : "warning"}>
                      Relationship: {dealState.relationshipScore}/10
                    </Badge>
                    <Badge variant="default">Progress: {dealState.dealProgress}%</Badge>
                  </div>
                )}
              </div>
              <button
                onClick={resetSimulation}
                className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
              >
                New Negotiation
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card title="Negotiation">
                  <div className="space-y-4 max-h-[500px] overflow-y-auto">
                    {messages.map((msg, idx) => (
                      <div key={idx}>
                        {msg.role !== "coach" && (
                          <div
                            className={`p-4 rounded-lg ${
                              msg.role === "user"
                                ? "bg-gradient-to-r from-agent-blue to-agent-cyan text-white ml-12"
                                : "bg-gray-800 border border-gray-700 text-gray-200 mr-12"
                            }`}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="default">
                                {msg.role === "user" ? "You" : "Counterparty"}
                              </Badge>
                            </div>
                            <p className="text-white">{msg.content}</p>
                          </div>
                        )}
                        {msg.role === "coach" && showCoaching && (
                          <div className="bg-amber-500/10 border border-amber-500/30 p-4 rounded-lg">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="warning">Coach</Badge>
                              {msg.coaching && (
                                <Badge variant={msg.coaching.moveQuality === "excellent" ? "success" : msg.coaching.moveQuality === "good" ? "default" : "warning"}>
                                  {msg.coaching.moveQuality}
                                </Badge>
                              )}
                            </div>
                            <p className="text-amber-200 mb-2">💡 {msg.content}</p>
                            {msg.coaching && (
                              <div className="space-y-2 text-sm">
                                {msg.coaching.tacticsUsed.length > 0 && (
                                  <div className="text-gray-300">
                                    <span className="font-semibold">Tactics:</span> {msg.coaching.tacticsUsed.join(", ")}
                                  </div>
                                )}
                                {msg.coaching.strengths.length > 0 && (
                                  <div className="text-green-300">
                                    <span className="font-semibold">✅ Strengths:</span>
                                    <ul className="ml-4 mt-1">
                                      {msg.coaching.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                                    </ul>
                                  </div>
                                )}
                                {msg.coaching.improvements.length > 0 && (
                                  <div className="text-orange-300">
                                    <span className="font-semibold">⚠️ Improvements:</span>
                                    <ul className="ml-4 mt-1">
                                      {msg.coaching.improvements.map((s, i) => <li key={i}>• {s}</li>)}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex gap-2">
                    <input
                      type="text"
                      className="flex-1 p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                      placeholder="Type your response..."
                      value={userMessage}
                      onChange={(e) => setUserMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && !loading && sendMessage()}
                      disabled={loading}
                    />
                    <button
                      onClick={sendMessage}
                      disabled={!userMessage.trim() || loading}
                      className="bg-gradient-to-r from-agent-cyan to-agent-blue text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                    >
                      {loading ? "Sending..." : "Send"}
                    </button>
                  </div>
                </Card>
              </div>

              <div>
                <Card title="Coaching Panel">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-400">Show real-time tips</span>
                      <button
                        onClick={() => setShowCoaching(!showCoaching)}
                        className={`px-3 py-1 rounded-lg text-sm font-semibold transition ${
                          showCoaching
                            ? "bg-agent-cyan text-white"
                            : "bg-gray-700 text-gray-300"
                        }`}
                      >
                        {showCoaching ? "ON" : "OFF"}
                      </button>
                    </div>

                    <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                      <h4 className="font-semibold text-white mb-2">Negotiation Tips</h4>
                      <ul className="text-sm text-gray-400 space-y-1">
                        <li>• Use specific comparables</li>
                        <li>• Build rapport first</li>
                        <li>• Listen for signals</li>
                        <li>• Know your BATNA</li>
                        <li>• Focus on value, not just price</li>
                      </ul>
                    </div>

                    {dealState && (
                      <div className="p-3 bg-gray-800 border border-gray-700 rounded-lg">
                        <h4 className="font-semibold text-white mb-2">Deal Status</h4>
                        <div className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-400">Phase:</span>
                            <span className="text-white font-semibold capitalize">{dealState.phase}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-gray-400">Relationship:</span>
                            <span className={`font-semibold ${
                              dealState.relationshipScore > 3 ? "text-green-400" :
                              dealState.relationshipScore < -3 ? "text-red-400" : "text-yellow-400"
                            }`}>
                              {dealState.relationshipScore}/10
                            </span>
                          </div>
                          <div>
                            <div className="flex justify-between mb-1">
                              <span className="text-gray-400">Progress:</span>
                              <span className="text-white font-semibold">{dealState.dealProgress}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-2">
                              <div
                                className="bg-gradient-to-r from-agent-cyan to-agent-blue h-2 rounded-full transition-all"
                                style={{ width: `${dealState.dealProgress}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </Card>
              </div>
            </div>
          </>
        )}
      </div>
    </AppShell>
  );
}
