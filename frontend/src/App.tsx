import React, { useState } from 'react';
import { Layout, Settings, Activity, Mail, Database, CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'settings' | 'logs'>('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <div className="fixed left-0 top-0 h-full w-64 bg-slate-900 border-r border-slate-800 p-6 flex flex-col">
        <div className="flex items-center gap-3 mb-12">
          <div className="p-2 bg-blue-600 rounded-lg">
            <RefreshCcw className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">TaskOrganizer</h1>
        </div>

        <nav className="space-y-4 flex-1">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${activeTab === 'dashboard' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Layout className="w-5 h-5" />
            <span>Dashboard</span>
          </button>
          <button 
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${activeTab === 'settings' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Settings className="w-5 h-5" />
            <span>Settings</span>
          </button>
          <button 
            onClick={() => setActiveTab('logs')}
            className={`w-full flex items-center gap-3 px-4 py-2 rounded-lg transition-all ${activeTab === 'logs' ? 'bg-blue-600/10 text-blue-400' : 'hover:bg-slate-800 text-slate-400'}`}
          >
            <Activity className="w-5 h-5" />
            <span>Activity Logs</span>
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-2 text-slate-500 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span>Worker Active</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="ml-64 p-8">
        {activeTab === 'dashboard' && (
          <div className="animate-in fade-in duration-500">
            <header className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Operations Dashboard</h2>
              <p className="text-slate-400">Overview of your automation status and sync metrics.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-blue-500/10 rounded-xl">
                    <CheckCircle2 className="w-6 h-6 text-blue-500" />
                  </div>
                  <span className="text-xs font-medium text-blue-400 bg-blue-400/10 px-2 py-1 rounded-full">+12%</span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">Total Synced</h3>
                <p className="text-2xl font-bold text-white">1,284</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-purple-500/10 rounded-xl">
                    <Mail className="w-6 h-6 text-purple-500" />
                  </div>
                  <span className="text-xs font-medium text-slate-400">Queue</span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">Pending Emails</h3>
                <p className="text-2xl font-bold text-white">0</p>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-red-500/10 rounded-xl">
                    <AlertCircle className="w-6 h-6 text-red-500" />
                  </div>
                  <span className="text-xs font-medium text-red-400">Last 24h</span>
                </div>
                <h3 className="text-slate-400 text-sm font-medium mb-1">Sync Errors</h3>
                <p className="text-2xl font-bold text-white">2</p>
              </div>
            </div>

            <section className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">
              <div className="p-6 border-b border-slate-800 flex items-center justify-between">
                <h3 className="font-bold">Recent Synchronizations</h3>
                <button className="text-sm text-blue-400 hover:text-blue-300 transition-colors">View All</button>
              </div>
              <div className="divide-y divide-slate-800">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-6 flex items-center gap-4 hover:bg-slate-800/50 transition-colors">
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-400">
                      G
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white">New Subscription Request</p>
                      <p className="text-xs text-slate-500">From: marketing@company.com</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-emerald-400 font-medium">Synced</p>
                      <p className="text-xs text-slate-500">2 mins ago</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="animate-in slide-in-from-bottom-5 duration-500 max-w-2xl">
            <header className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Integrations</h2>
              <p className="text-slate-400">Connect your services to start automating tasks.</p>
            </header>

            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <div className="flex items-center gap-6 mb-6">
                  <div className="p-4 bg-red-500/10 rounded-2xl">
                    <Mail className="w-8 h-8 text-red-500" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white">Google Gmail</h4>
                    <p className="text-slate-400 text-sm">Scan labels and retrieve email contents.</p>
                  </div>
                  <button 
                    className="px-6 py-2 bg-white text-slate-950 font-bold rounded-lg hover:bg-slate-200 transition-colors"
                    onClick={() => window.location.href = 'http://localhost:3000/auth/google'}
                  >
                    Connect
                  </button>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-xl flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <span>Not connected</span>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 p-8 rounded-2xl">
                <div className="flex items-center gap-6 mb-6">
                  <div className="p-4 bg-slate-800 rounded-2xl">
                    <Database className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xl font-bold text-white">Notion Database</h4>
                    <p className="text-slate-400 text-sm">Create pages automatically from emails.</p>
                  </div>
                  <button className="px-6 py-2 bg-slate-800 text-white font-bold rounded-lg hover:bg-slate-700 transition-colors border border-slate-700">
                    Connect
                  </button>
                </div>
                <div className="p-4 bg-slate-800/50 rounded-xl flex items-center gap-3 text-sm text-slate-400">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <span>Not connected</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'logs' && (
          <div className="animate-in fade-in duration-500">
             <header className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-2">Activity Logs</h2>
              <p className="text-slate-400">Technical history of every sync operation.</p>
            </header>
            
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 font-mono text-xs text-slate-400 h-[600px] overflow-y-auto">
              <p className="text-blue-400">[SYSTEM] Sync worker started at 2026-04-16T15:30:00Z</p>
              <p>[INFO] Scanning Gmail for label "👉 Notion"...</p>
              <p>[INFO] Found 3 messages.</p>
              <p className="text-emerald-400">[SUCCESS] Synced: "Project Proposal" to Notion.</p>
              <p className="text-emerald-400">[SUCCESS] Synced: "Meeting Minutes" to Notion.</p>
              <p className="text-red-400">[ERROR] Failed to sync: "Invoice #123" - Missing content.</p>
              <p className="text-slate-500">[INFO] Worker sleeping for 5 minutes...</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
