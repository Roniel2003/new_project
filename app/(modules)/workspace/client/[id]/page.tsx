"use client";

import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Badge from "@/components/Badge";
import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";

type Client = {
  id: string;
  name: string;
  sport: string;
  email?: string;
  phone?: string;
  status: string;
  notes?: string;
  createdAt: string;
  contracts: any[];
  reminders: any[];
  tasks: any[];
  adviceLog: any[];
};

export default function ClientDashboardPage() {
  const params = useParams();
  const router = useRouter();
  const clientId = params.id as string;
  const userId = "demo-user";

  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"overview" | "tasks" | "reminders" | "contracts" | "advice">("overview");
  
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showReminderForm, setShowReminderForm] = useState(false);
  const [showContractForm, setShowContractForm] = useState(false);
  
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium", dueDate: "" });
  const [newReminder, setNewReminder] = useState({ title: "", description: "", priority: "medium", dueDate: "" });
  const [newContract, setNewContract] = useState({ title: "", description: "" });

  useEffect(() => {
    fetchClientData();
  }, [clientId]);

  const fetchClientData = async () => {
    try {
      setLoading(true);
      // Fetch client with all related data
      const [clientRes, tasksRes, remindersRes, adviceRes] = await Promise.all([
        fetch(`/api/workspace/clients/${clientId}`),
        fetch(`/api/workspace/tasks?userId=${userId}&clientId=${clientId}`),
        fetch(`/api/workspace/reminders?userId=${userId}&clientId=${clientId}`),
        fetch(`/api/workspace/advice?userId=${userId}&clientId=${clientId}`),
      ]);

      const clientData = await clientRes.json();
      const tasks = await tasksRes.json();
      const reminders = await remindersRes.json();
      const advice = await adviceRes.json();

      setClient({
        ...clientData,
        tasks,
        reminders,
        adviceLog: advice,
      });
    } catch (error) {
      console.error("Failed to fetch client data:", error);
    } finally {
      setLoading(false);
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "danger";
      case "medium": return "warning";
      case "low": return "success";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed": return "success";
      case "in_progress": return "warning";
      case "pending": return "default";
      default: return "default";
    }
  };
  
  const addTask = () => {
    const task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      status: "todo",
      dueDate: newTask.dueDate,
      clientId,
      createdAt: new Date().toISOString(),
    };
    setClient({ ...client!, tasks: [...(client?.tasks || []), task] });
    setNewTask({ title: "", description: "", priority: "medium", dueDate: "" });
    setShowTaskForm(false);
  };
  
  const addReminder = () => {
    const reminder = {
      id: Date.now().toString(),
      title: newReminder.title,
      description: newReminder.description,
      priority: newReminder.priority,
      status: "pending",
      dueDate: newReminder.dueDate,
      clientId,
      createdAt: new Date().toISOString(),
    };
    setClient({ ...client!, reminders: [...(client?.reminders || []), reminder] });
    setNewReminder({ title: "", description: "", priority: "medium", dueDate: "" });
    setShowReminderForm(false);
  };
  
  const addContract = () => {
    const contract = {
      id: Date.now().toString(),
      title: newContract.title,
      description: newContract.description,
      clientId,
      createdAt: new Date().toISOString(),
    };
    setClient({ ...client!, contracts: [...(client?.contracts || []), contract] });
    setNewContract({ title: "", description: "" });
    setShowContractForm(false);
  };

  if (loading) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-400">Loading client dashboard...</p>
        </div>
      </AppShell>
    );
  }

  if (!client) {
    return (
      <AppShell>
        <div className="flex items-center justify-center h-64">
          <p className="text-gray-400">Client not found</p>
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <button
            onClick={() => router.push("/workspace")}
            className="text-agent-cyan hover:text-agent-cyan/80 mb-4 flex items-center gap-2"
          >
            ← Back to Workspace
          </button>
          
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{client.name}</h1>
              <div className="flex items-center gap-3">
                <Badge variant="default">{client.sport}</Badge>
                <Badge variant={client.status === "active" ? "success" : "default"}>
                  {client.status}
                </Badge>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setShowContractForm(true)}
                className="px-4 py-2 bg-gradient-to-r from-agent-orange to-agent-gold text-white rounded-lg hover:opacity-90 transition font-semibold text-sm"
              >
                + Add Contract
              </button>
              <button
                onClick={() => setShowTaskForm(true)}
                className="px-4 py-2 bg-gradient-to-r from-agent-cyan to-agent-blue text-white rounded-lg hover:opacity-90 transition font-semibold text-sm"
              >
                + Add Task
              </button>
              <button
                onClick={() => setShowReminderForm(true)}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-lg hover:opacity-90 transition font-semibold text-sm"
              >
                + Add Reminder
              </button>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        {(client.email || client.phone) && (
          <Card title="Contact Information">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {client.email && (
                <div>
                  <p className="text-sm text-gray-400">Email</p>
                  <p className="text-white">{client.email}</p>
                </div>
              )}
              {client.phone && (
                <div>
                  <p className="text-sm text-gray-400">Phone</p>
                  <p className="text-white">{client.phone}</p>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card title="">
            <div className="text-center">
              <p className="text-3xl font-bold text-agent-cyan">{client.contracts?.length || 0}</p>
              <p className="text-sm text-gray-400 mt-1">Contracts</p>
            </div>
          </Card>
          <Card title="">
            <div className="text-center">
              <p className="text-3xl font-bold text-agent-orange">{client.tasks?.filter(t => t.status !== "completed").length || 0}</p>
              <p className="text-sm text-gray-400 mt-1">Active Tasks</p>
            </div>
          </Card>
          <Card title="">
            <div className="text-center">
              <p className="text-3xl font-bold text-purple-400">{client.reminders?.filter(r => r.status === "pending").length || 0}</p>
              <p className="text-sm text-gray-400 mt-1">Pending Reminders</p>
            </div>
          </Card>
          <Card title="">
            <div className="text-center">
              <p className="text-3xl font-bold text-green-400">{client.adviceLog?.length || 0}</p>
              <p className="text-sm text-gray-400 mt-1">Advice Requests</p>
            </div>
          </Card>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-700">
          {["overview", "tasks", "reminders", "contracts", "advice"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-3 font-semibold transition capitalize ${
                activeTab === tab
                  ? "text-agent-cyan border-b-2 border-agent-cyan"
                  : "text-gray-400 hover:text-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {client.notes && (
              <Card title="Notes">
                <p className="text-gray-300 whitespace-pre-wrap">{client.notes}</p>
              </Card>
            )}

            <Card title="Recent Activity">
              <div className="space-y-3">
                {client.tasks?.slice(0, 3).map((task) => (
                  <div key={task.id} className="flex items-center justify-between p-3 bg-gray-800/50 rounded-lg">
                    <div>
                      <p className="text-white font-semibold">{task.title}</p>
                      <p className="text-sm text-gray-400">Task • {new Date(task.createdAt).toLocaleDateString()}</p>
                    </div>
                    <Badge variant={getStatusColor(task.status)}>{task.status}</Badge>
                  </div>
                ))}
                {(!client.tasks || client.tasks.length === 0) && (
                  <p className="text-gray-400 text-center py-4">No recent activity</p>
                )}
              </div>
            </Card>
          </div>
        )}

        {activeTab === "tasks" && (
          <Card title="Tasks">
            <div className="space-y-3">
              {client.tasks?.map((task) => (
                <div key={task.id} className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{task.title}</h4>
                      {task.description && (
                        <p className="text-sm text-gray-400 mt-1">{task.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getPriorityColor(task.priority)}>{task.priority}</Badge>
                      <Badge variant={getStatusColor(task.status)}>{task.status}</Badge>
                    </div>
                  </div>
                  {task.dueDate && (
                    <p className="text-sm text-gray-400">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                  )}
                  {task.aiSuggested && (
                    <div className="mt-2 p-2 bg-blue-500/10 border border-blue-500/30 rounded text-sm">
                      <p className="text-blue-300">🤖 AI Suggested: {task.aiReasoning}</p>
                    </div>
                  )}
                </div>
              ))}
              {(!client.tasks || client.tasks.length === 0) && (
                <p className="text-gray-400 text-center py-8">No tasks for this client</p>
              )}
            </div>
          </Card>
        )}

        {activeTab === "reminders" && (
          <Card title="Reminders">
            <div className="space-y-3">
              {client.reminders?.map((reminder) => (
                <div key={reminder.id} className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="text-white font-semibold">{reminder.title}</h4>
                      {reminder.description && (
                        <p className="text-sm text-gray-400 mt-1">{reminder.description}</p>
                      )}
                      <p className="text-sm text-gray-400 mt-2">
                        Due: {new Date(reminder.dueDate).toLocaleString()}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={getPriorityColor(reminder.priority)}>{reminder.priority}</Badge>
                      <Badge variant={getStatusColor(reminder.status)}>{reminder.status}</Badge>
                    </div>
                  </div>
                </div>
              ))}
              {(!client.reminders || client.reminders.length === 0) && (
                <p className="text-gray-400 text-center py-8">No reminders for this client</p>
              )}
            </div>
          </Card>
        )}

        {activeTab === "contracts" && (
          <Card title="Contracts">
            <div className="space-y-3">
              {client.contracts?.map((contract) => (
                <div key={contract.id} className="p-4 bg-gray-800/50 rounded-lg">
                  <h4 className="text-white font-semibold">{contract.title}</h4>
                  <p className="text-sm text-gray-400 mt-1">
                    Created: {new Date(contract.createdAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
              {(!client.contracts || client.contracts.length === 0) && (
                <p className="text-gray-400 text-center py-8">No contracts for this client</p>
              )}
            </div>
          </Card>
        )}

        {activeTab === "advice" && (
          <Card title="Advice History">
            <div className="space-y-4">
              {client.adviceLog?.map((log) => (
                <div key={log.id} className="p-4 bg-gray-800/50 rounded-lg">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="default">{log.category}</Badge>
                    <p className="text-sm text-gray-400">{new Date(log.createdAt).toLocaleDateString()}</p>
                  </div>
                  <p className="text-white font-semibold mb-2">Q: {log.question}</p>
                  <p className="text-gray-300 text-sm whitespace-pre-wrap">{log.advice}</p>
                </div>
              ))}
              {(!client.adviceLog || client.adviceLog.length === 0) && (
                <p className="text-gray-400 text-center py-8">No advice history for this client</p>
              )}
            </div>
          </Card>
        )}

        {/* Add Task Form Modal */}
        {showTaskForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Add Task for {client.name}</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Task Title"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                />
                <textarea
                  placeholder="Description (optional)"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  rows={3}
                />
                <select
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan"
                  value={newTask.priority}
                  onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <input
                  type="date"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan"
                  value={newTask.dueDate}
                  onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                />
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={addTask}
                    disabled={!newTask.title}
                    className="flex-1 bg-gradient-to-r from-agent-cyan to-agent-blue text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                  >
                    Add Task
                  </button>
                  <button
                    onClick={() => {
                      setShowTaskForm(false);
                      setNewTask({ title: "", description: "", priority: "medium", dueDate: "" });
                    }}
                    className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Reminder Form Modal */}
        {showReminderForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Add Reminder for {client.name}</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Reminder Title"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-500"
                  value={newReminder.title}
                  onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                />
                <textarea
                  placeholder="Description (optional)"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-500"
                  value={newReminder.description}
                  onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                  rows={3}
                />
                <select
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  value={newReminder.priority}
                  onChange={(e) => setNewReminder({ ...newReminder, priority: e.target.value })}
                >
                  <option value="low">Low Priority</option>
                  <option value="medium">Medium Priority</option>
                  <option value="high">High Priority</option>
                </select>
                <div>
                  <label className="block text-sm text-gray-400 mb-2">📅 Due Date & Time</label>
                  <input
                    type="datetime-local"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 cursor-pointer [color-scheme:dark]"
                    value={newReminder.dueDate}
                    onChange={(e) => setNewReminder({ ...newReminder, dueDate: e.target.value })}
                    min={new Date().toISOString().slice(0, 16)}
                  />
                </div>
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={addReminder}
                    disabled={!newReminder.title || !newReminder.dueDate}
                    className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                  >
                    Add Reminder
                  </button>
                  <button
                    onClick={() => {
                      setShowReminderForm(false);
                      setNewReminder({ title: "", description: "", priority: "medium", dueDate: "" });
                    }}
                    className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Add Contract Form Modal */}
        {showContractForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <div className="bg-gray-900 border border-gray-700 rounded-lg p-6 max-w-md w-full mx-4">
              <h3 className="text-xl font-bold text-white mb-4">Add Contract for {client.name}</h3>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Contract Title"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange placeholder-gray-500"
                  value={newContract.title}
                  onChange={(e) => setNewContract({ ...newContract, title: e.target.value })}
                />
                <textarea
                  placeholder="Contract Description (optional)"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange placeholder-gray-500"
                  value={newContract.description}
                  onChange={(e) => setNewContract({ ...newContract, description: e.target.value })}
                  rows={4}
                />
                <div className="flex gap-2 pt-2">
                  <button
                    onClick={addContract}
                    disabled={!newContract.title}
                    className="flex-1 bg-gradient-to-r from-agent-orange to-agent-gold text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                  >
                    Add Contract
                  </button>
                  <button
                    onClick={() => {
                      setShowContractForm(false);
                      setNewContract({ title: "", description: "" });
                    }}
                    className="px-6 py-3 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition font-semibold"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </AppShell>
  );
}
