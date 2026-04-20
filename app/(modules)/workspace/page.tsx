"use client";

import { AppShell } from "@/components/AppShell";
import { Card } from "@/components/Card";
import Badge from "@/components/Badge";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type Client = {
  id: string;
  name: string;
  sport: string;
  email?: string;
  phone?: string;
  status: string;
  notes?: string;
  userId?: string;
  createdAt: string | Date;
  updatedAt?: string | Date;
};

type Task = {
  id: string;
  title: string;
  description?: string;
  priority: string;
  status: string;
  dueDate?: string;
  aiSuggested?: boolean;
  aiReasoning?: string;
};

type Reminder = {
  id: string;
  title: string;
  description?: string;
  dueDate: string;
  priority: string;
  status: string;
};

type AdviceLog = {
  id: string;
  question: string;
  advice: string;
  category: string;
  createdAt: string;
};

export default function WorkspacePage() {
  const router = useRouter();
  const userId = "demo-user";
  
  const [activeTab, setActiveTab] = useState<"clients" | "tasks" | "reminders" | "advice" | "settings">("clients");
  const [clients, setClients] = useState<Client[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [reminders, setReminders] = useState<Reminder[]>([]);
  const [adviceLogs, setAdviceLogs] = useState<AdviceLog[]>([]);
  
  const [showClientForm, setShowClientForm] = useState(false);
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [showReminderForm, setShowReminderForm] = useState(false);
  const [showAdviceForm, setShowAdviceForm] = useState(false);
  
  const [newClient, setNewClient] = useState({ name: "", sport: "basketball", email: "", phone: "", notes: "" });
  const [newTask, setNewTask] = useState({ title: "", description: "", priority: "medium", dueDate: "" });
  const [newReminder, setNewReminder] = useState({ title: "", description: "", priority: "medium", dueDate: "" });
  const [adviceQuestion, setAdviceQuestion] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [generatingTasks, setGeneratingTasks] = useState(false);
  const [notificationPrefs, setNotificationPrefs] = useState({ email: "", phone: "", emailEnabled: true, smsEnabled: false });

  useEffect(() => {
    fetchAllData();
  }, []);
  
  const fetchAllData = async () => {
    try {
      const [clientsRes, tasksRes, remindersRes, adviceRes] = await Promise.all([
        fetch(`/api/workspace/clients?userId=${userId}`),
        fetch(`/api/workspace/tasks?userId=${userId}`),
        fetch(`/api/workspace/reminders?userId=${userId}`),
        fetch(`/api/workspace/advice?userId=${userId}`),
      ]);
      
      const clientsData = await clientsRes.json();
      const tasksData = await tasksRes.json();
      const remindersData = await remindersRes.json();
      const adviceData = await adviceRes.json();
      
      setClients(Array.isArray(clientsData) ? clientsData : []);
      setTasks(Array.isArray(tasksData) ? tasksData : []);
      setReminders(Array.isArray(remindersData) ? remindersData : []);
      setAdviceLogs(Array.isArray(adviceData) ? adviceData : []);
    } catch (error) {
      console.error("Failed to fetch workspace data:", error);
    }
  };
  
  const resetWorkspace = () => {
    setClients([]);
    setTasks([]);
    setReminders([]);
    setAdviceLogs([]);
    setShowClientForm(false);
    setShowTaskForm(false);
    setShowReminderForm(false);
    setShowAdviceForm(false);
  };

  const addClient = async () => {
    try {
      console.log("=== FRONTEND: Adding client ===");
      const requestBody = {
        name: newClient.name,
        sport: newClient.sport,
        email: newClient.email,
        phone: newClient.phone,
        notes: newClient.notes,
        userId,
      };
      console.log("Request body:", requestBody);
      
      const res = await fetch("/api/workspace/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(requestBody),
      });
      
      console.log("Response status:", res.status);
      console.log("Response ok:", res.ok);
      
      const data = await res.json();
      console.log("Response data:", data);
      
      if (!res.ok) {
        console.error("API Error:", data);
        alert(`Failed to add client: ${data.error || 'Unknown error'}\nDetails: ${data.details || 'No details'}`);
        return;
      }
      
      console.log("Client added successfully:", data);
      setClients([...clients, data]);
      setNewClient({ name: "", sport: "basketball", email: "", phone: "", notes: "" });
      setShowClientForm(false);
    } catch (error) {
      console.error("Failed to add client - Exception:", error);
      alert("Failed to add client. Please try again.");
    }
  };
  
  const addTask = async () => {
    try {
      const res = await fetch("/api/workspace/tasks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTask.title,
          description: newTask.description,
          priority: newTask.priority,
          dueDate: newTask.dueDate,
          userId,
        }),
      });
      const task = await res.json();
      setTasks([...tasks, task]);
      setNewTask({ title: "", description: "", priority: "medium", dueDate: "" });
      setShowTaskForm(false);
    } catch (error) {
      console.error("Failed to add task:", error);
      alert("Failed to add task. Please try again.");
    }
  };
  
  const addReminder = async () => {
    try {
      const res = await fetch("/api/workspace/reminders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newReminder.title,
          description: newReminder.description,
          priority: newReminder.priority,
          dueDate: newReminder.dueDate,
          userId,
        }),
      });
      const reminder = await res.json();
      setReminders([...reminders, reminder]);
      setNewReminder({ title: "", description: "", priority: "medium", dueDate: "" });
      setShowReminderForm(false);
    } catch (error) {
      console.error("Failed to add reminder:", error);
      alert("Failed to add reminder. Please try again.");
    }
  };
  
  const getAIAdvice = async () => {
    if (!adviceQuestion.trim()) return;
    
    setLoading(true);
    try {
      const res = await fetch("/api/workspace/advice", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: adviceQuestion, userId }),
      });
      const data = await res.json();
      
      if (!res.ok) {
        const errorMsg = data.details ? `${data.error}\n\nDetails: ${data.details}` : data.error || 'Failed to get advice';
        alert(errorMsg);
        console.error("API Error:", data);
        return;
      }
      
      setAdviceLogs([data, ...adviceLogs]);
      setAdviceQuestion("");
      setShowAdviceForm(false);
    } catch (error) {
      console.error("Failed to get advice:", error);
      alert("Failed to get advice. Check console for details.");
    } finally {
      setLoading(false);
    }
  };
  
  const generateAITasks = async () => {
    setGeneratingTasks(true);
    try {
      const res = await fetch("/api/workspace/tasks/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId }),
      });
      const data = await res.json();
      if (data.tasks) {
        setTasks([...tasks, ...data.tasks]);
      }
    } catch (error) {
      console.error("Failed to generate tasks:", error);
    } finally {
      setGeneratingTasks(false);
    }
  };
  
  const saveNotificationPrefs = async () => {
    try {
      await fetch("/api/workspace/notifications/preferences", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, ...notificationPrefs }),
      });
      alert("Notification preferences saved!");
    } catch (error) {
      console.error("Failed to save preferences:", error);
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

  return (
    <AppShell>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">Agent Workspace</h1>
            <p className="text-gray-400 mt-2">
              AI-powered client management with tasks, reminders, and advice
            </p>
          </div>
          {(clients.length > 0 || tasks.length > 0 || reminders.length > 0) && (
            <button
              onClick={resetWorkspace}
              className="px-6 py-2 bg-gradient-to-r from-gray-700 to-gray-600 text-white rounded-lg hover:from-gray-600 hover:to-gray-500 transition font-semibold"
            >
              ← Clear All
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-gray-700">
          {["clients", "tasks", "reminders", "advice", "settings"].map((tab) => (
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

        {/* Clients Tab */}
        {activeTab === "clients" && (
          <Card title="Clients">
            <div className="space-y-4">
              {clients.length === 0 ? (
                <p className="text-gray-400 text-sm">No clients yet. Add your first client below.</p>
              ) : (
                <div className="space-y-2">
                  {clients.filter(c => c.id).map((client) => (
                    <div
                      key={client.id}
                      onClick={() => router.push(`/workspace/client/${client.id}`)}
                      className="p-4 bg-gray-800 border border-gray-700 rounded-lg hover:border-agent-cyan transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-semibold text-white">{client.name}</div>
                          <div className="text-sm text-gray-400">{client.sport}</div>
                          {client.email && <div className="text-xs text-gray-500 mt-1">{client.email}</div>}
                        </div>
                        <Badge variant={client.status === "active" ? "success" : "default"}>
                          {client.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showClientForm ? (
                <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg space-y-3">
                  <input
                    type="text"
                    placeholder="Client Name"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                    value={newClient.name}
                    onChange={(e) => setNewClient({ ...newClient, name: e.target.value })}
                  />
                  <select
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan"
                    value={newClient.sport}
                    onChange={(e) => setNewClient({ ...newClient, sport: e.target.value })}
                  >
                    <option value="basketball">Basketball</option>
                    <option value="football">Football</option>
                    <option value="baseball">Baseball</option>
                    <option value="soccer">Soccer</option>
                  </select>
                  <input
                    type="email"
                    placeholder="Email (optional)"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                    value={newClient.email}
                    onChange={(e) => setNewClient({ ...newClient, email: e.target.value })}
                  />
                  <input
                    type="tel"
                    placeholder="Phone (optional)"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                    value={newClient.phone}
                    onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                  />
                  <textarea
                    placeholder="Notes (optional)"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                    value={newClient.notes}
                    onChange={(e) => setNewClient({ ...newClient, notes: e.target.value })}
                    rows={3}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={addClient}
                      disabled={!newClient.name}
                      className="w-full bg-gradient-to-r from-agent-cyan to-agent-blue text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                    >
                      Add Client
                    </button>
                    <button
                      onClick={() => setShowClientForm(false)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowClientForm(true)}
                  className="w-full px-4 py-2 border-2 border-dashed border-agent-cyan text-agent-cyan rounded-lg hover:bg-agent-cyan/5 transition-colors"
                >
                  + Add Client
                </button>
              )}
            </div>
          </Card>
        )}

        {/* Tasks Tab */}
        {activeTab === "tasks" && (
          <Card title="Tasks">
            <div className="space-y-4">
              <div className="flex gap-2">
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="px-4 py-2 bg-gradient-to-r from-agent-cyan to-agent-blue text-white rounded-lg hover:opacity-90 transition font-semibold"
                >
                  + Add Task
                </button>
                <button
                  onClick={generateAITasks}
                  disabled={generatingTasks}
                  className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-lg hover:opacity-90 transition font-semibold disabled:opacity-50"
                >
                  {generatingTasks ? "Generating..." : "🤖 Generate AI Tasks"}
                </button>
              </div>

              {tasks.length === 0 ? (
                <p className="text-gray-400 text-sm">No tasks yet. Add a task or generate AI suggestions.</p>
              ) : (
                <div className="space-y-3">
                  {tasks.filter(t => t.id).map((task) => (
                    <div key={task.id} className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h4 className="text-white font-semibold">{task.title}</h4>
                          {task.description && (
                            <p className="text-sm text-gray-400 mt-1">{task.description}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={getPriorityColor(task.priority)}>{task.priority}</Badge>
                          <Badge variant="default">{task.status}</Badge>
                        </div>
                      </div>
                      {task.dueDate && (
                        <p className="text-sm text-gray-400">Due: {new Date(task.dueDate).toLocaleDateString()}</p>
                      )}
                      {task.aiSuggested && task.aiReasoning && (
                        <div className="mt-2 p-2 bg-purple-500/10 border border-purple-500/30 rounded text-sm">
                          <p className="text-purple-300">🤖 AI Suggested: {task.aiReasoning}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {showTaskForm && (
                <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg space-y-3">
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
                  <div className="flex gap-2">
                    <button
                      onClick={addTask}
                      disabled={!newTask.title}
                      className="w-full bg-gradient-to-r from-agent-cyan to-agent-blue text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                    >
                      Add Task
                    </button>
                    <button
                      onClick={() => setShowTaskForm(false)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Reminders Tab */}
        {activeTab === "reminders" && (
          <Card title="Reminders">
            <div className="space-y-4">
              <button
                onClick={() => setShowReminderForm(true)}
                className="px-4 py-2 bg-gradient-to-r from-agent-orange to-agent-gold text-white rounded-lg hover:opacity-90 transition font-semibold"
              >
                + Add Reminder
              </button>

              {reminders.length === 0 ? (
                <p className="text-gray-400 text-sm">No reminders yet. Add your first reminder.</p>
              ) : (
                <div className="space-y-3">
                  {reminders.filter(r => r.id).map((reminder) => (
                    <div key={reminder.id} className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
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
                          <Badge variant={reminder.status === "pending" ? "warning" : "success"}>
                            {reminder.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {showReminderForm && (
                <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg space-y-3">
                  <input
                    type="text"
                    placeholder="Reminder Title"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange placeholder-gray-500"
                    value={newReminder.title}
                    onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                  />
                  <textarea
                    placeholder="Description (optional)"
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange placeholder-gray-500"
                    value={newReminder.description}
                    onChange={(e) => setNewReminder({ ...newReminder, description: e.target.value })}
                    rows={3}
                  />
                  <select
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange"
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
                      className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-orange cursor-pointer [color-scheme:dark]"
                      value={newReminder.dueDate}
                      onChange={(e) => setNewReminder({ ...newReminder, dueDate: e.target.value })}
                      min={new Date().toISOString().slice(0, 16)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={addReminder}
                      disabled={!newReminder.title || !newReminder.dueDate}
                      className="w-full bg-gradient-to-r from-agent-orange to-agent-gold text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                    >
                      Add Reminder
                    </button>
                    <button
                      onClick={() => setShowReminderForm(false)}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Advice Tab */}
        {activeTab === "advice" && (
          <Card title="AI Advice & Audit Trail">
            <div className="space-y-4">
              <button
                onClick={() => setShowAdviceForm(!showAdviceForm)}
                className="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-lg hover:opacity-90 transition font-semibold"
              >
                🤖 Ask AI for Advice
              </button>

              {showAdviceForm && (
                <div className="p-4 bg-gray-800/50 border border-gray-700 rounded-lg space-y-3">
                  <textarea
                    placeholder="Ask a question about contracts, negotiations, compliance, or client management..."
                    className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-500"
                    value={adviceQuestion}
                    onChange={(e) => setAdviceQuestion(e.target.value)}
                    rows={4}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={getAIAdvice}
                      disabled={!adviceQuestion.trim() || loading}
                      className="w-full bg-gradient-to-r from-purple-600 to-purple-500 text-white py-3 rounded-lg font-semibold hover:opacity-90 transition disabled:opacity-50"
                    >
                      {loading ? "Getting Advice..." : "Get AI Advice"}
                    </button>
                    <button
                      onClick={() => {
                        setShowAdviceForm(false);
                        setAdviceQuestion("");
                      }}
                      className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}

              {adviceLogs.length === 0 ? (
                <p className="text-gray-400 text-sm">No advice history yet. Ask AI for expert guidance.</p>
              ) : (
                <div className="space-y-4">
                  {adviceLogs.filter(l => l.id).map((log) => (
                    <div key={log.id} className="p-4 bg-gray-800 border border-gray-700 rounded-lg">
                      <div className="flex items-start justify-between mb-2">
                        <Badge variant="default">{log.category}</Badge>
                        <p className="text-sm text-gray-400">{new Date(log.createdAt).toLocaleDateString()}</p>
                      </div>
                      <p className="text-white font-semibold mb-2">Q: {log.question}</p>
                      <p className="text-gray-300 text-sm whitespace-pre-wrap">{log.advice}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <Card title="Notification Preferences">
            <div className="space-y-4">
              <p className="text-gray-400 text-sm">
                Configure how you receive reminder notifications via email and SMS.
              </p>
              
              <div className="space-y-3">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                  value={notificationPrefs.email}
                  onChange={(e) => setNotificationPrefs({ ...notificationPrefs, email: e.target.value })}
                />
                
                <input
                  type="tel"
                  placeholder="Phone Number (for SMS)"
                  className="w-full p-3 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-agent-cyan placeholder-gray-500"
                  value={notificationPrefs.phone}
                  onChange={(e) => setNotificationPrefs({ ...notificationPrefs, phone: e.target.value })}
                />

                <div className="flex items-center gap-3 p-3 bg-gray-800 border border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    checked={notificationPrefs.emailEnabled}
                    onChange={(e) => setNotificationPrefs({ ...notificationPrefs, emailEnabled: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <label className="text-white">Enable Email Notifications</label>
                </div>

                <div className="flex items-center gap-3 p-3 bg-gray-800 border border-gray-700 rounded-lg">
                  <input
                    type="checkbox"
                    checked={notificationPrefs.smsEnabled}
                    onChange={(e) => setNotificationPrefs({ ...notificationPrefs, smsEnabled: e.target.checked })}
                    className="w-4 h-4"
                  />
                  <label className="text-white">Enable SMS Notifications</label>
                </div>

                <button
                  onClick={saveNotificationPrefs}
                  className="w-full bg-gradient-to-r from-agent-cyan to-agent-blue text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
                >
                  Save Preferences
                </button>

                <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <p className="text-blue-300 text-sm">
                    <strong>Note:</strong> To enable SMS and email notifications, you need to configure Resend and Twilio API keys in your environment variables. See WORKSPACE_FEATURES.md for setup instructions.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
