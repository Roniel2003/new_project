import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Link from "next/link";

export default function Dashboard() {
  return (
    <AppShell>
      <div className="space-y-8">
        <div className="text-center py-8">
          <h1 className="text-5xl font-bold mb-4">
            <span className="text-agent-blue">Agent</span>
            <span className="text-agent-orange">OS</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Your comprehensive platform for sports agent training and professional development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/learn" className="block group">
            <Card className="h-full group-hover:border-agent-cyan transition-all">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-agent-blue to-agent-cyan flex items-center justify-center text-2xl shadow-lg">
                  📚
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-agent-cyan transition">
                    Contract Intelligence
                  </h3>
                  <p className="text-sm text-gray-400">
                    Upload contracts and get plain-English breakdowns, risk flags, and negotiation levers
                  </p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/sim" className="block group">
            <Card className="h-full group-hover:border-agent-cyan transition-all">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-agent-cyan to-agent-blue flex items-center justify-center text-2xl shadow-lg">
                  🎯
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-agent-cyan transition">
                    Negotiation Simulator
                  </h3>
                  <p className="text-sm text-gray-400">
                    Practice deal-making in realistic scenarios with AI-powered counterparties
                  </p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/compliance" className="block group">
            <Card className="h-full group-hover:border-agent-orange transition-all">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-agent-orange to-agent-gold flex items-center justify-center text-2xl shadow-lg">
                  ⚖️
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-agent-orange transition">
                    Compliance Guardrails
                  </h3>
                  <p className="text-sm text-gray-400">
                    Check actions against NCAA, FIBA, and league rules before you act
                  </p>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/workspace" className="block group">
            <Card className="h-full group-hover:border-agent-gold transition-all">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-agent-gold to-agent-orange flex items-center justify-center text-2xl shadow-lg">
                  💼
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-agent-gold transition">
                    Agent Workspace
                  </h3>
                  <p className="text-sm text-gray-400">
                    Manage clients, contracts, and reminders with an audit trail
                  </p>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        <Card>
          <div className="text-center py-6">
            <h3 className="text-2xl font-semibold text-white mb-3">Professional Agent Training</h3>
            <p className="text-gray-400 max-w-3xl mx-auto">
              AgentOS provides comprehensive training tools to help aspiring sports agents build credibility and confidence. 
              Master contract analysis, negotiation tactics, compliance requirements, and client management in one powerful platform.
            </p>
          </div>
        </Card>
      </div>
    </AppShell>
  );
}
