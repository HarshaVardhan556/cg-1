'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { 
  Terminal, 
  Code2, 
  Key, 
  Settings, 
  Activity, 
  ShieldCheck, 
  Lock, 
  ChevronRight,
  Copy,
  Zap,
  Globe,
  Database
} from 'lucide-react'

const endpoints = [
  { method: 'GET', path: '/v2/sessions/sync', desc: 'Retrieve synchronized behavioral signals for a specific node.', params: 'api_key, node_id, timestamp' },
  { method: 'POST', path: '/v2/signals/ingest', desc: 'Push raw hashed behavioral events to the intelligence layer.', params: 'events[], device_id, context' },
  { method: 'GET', path: '/v2/analytics/categories', desc: 'Fetch real-time category-level engagement metrics.', params: 'period, threshold' },
  { method: 'POST', path: '/v2/auth/rotate', desc: 'Rotate endpoint-specific encryption keys for PII safety.', params: 'master_key' },
]

export default function ApiReferencePage() {
  return (
    <main className="min-h-screen bg-[#070418] text-white selection:bg-indigo-500/30 overflow-hidden">
      <Navbar dark={true} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-12 border-b border-white/5 bg-[#010D26]">
        <div className="absolute inset-0 z-0 opacity-10 dark-grid" />
        <div className="max-w-[1440px] mx-auto px-6 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-12">
          <div className="flex-1 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10B981]" />
               <span className="text-[10px] font-mono font-black uppercase tracking-[0.3em] text-white">API Core v2.4.1</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-display font-black tracking-tighter leading-none">
              Control the <br />
              <span className="text-gradient-brand">Signal Flow.</span>
            </h1>
            <p className="max-w-xl text-lg text-white/40 font-body leading-relaxed">
              Complete programmatic access to the Cognera engine. Build custom dashboards, automated pipelines, and private behavioral nodes.
            </p>
          </div>
          
          {/* Quick Metrics */}
          <div className="grid grid-cols-2 gap-4">
             {[
               { icon: Activity, label: "Latency", val: "1.4ms" },
               { icon: Zap, label: "Uptime", val: "99.99%" },
               { icon: Database, label: "Node Sync", val: "Global" },
               { icon: Globe, label: "Endpoints", val: "14 Nodes" }
             ].map((stat, i) => (
               <div key={i} className="p-6 rounded-2xl bg-white/05 border border-white/5 flex flex-col gap-3">
                  <stat.icon size={18} className="text-indigo-400" />
                  <div className="space-y-1">
                     <div className="text-[10px] font-mono font-black text-white/20 uppercase tracking-widest">{stat.label}</div>
                     <div className="text-base font-display font-black text-white">{stat.val}</div>
                  </div>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Documentation Body */}
      <div className="max-w-[1440px] mx-auto px-6 py-16 grid lg:grid-cols-[260px_1fr] gap-16">
        
        {/* Navigation Sidebar */}
        <aside className="hidden lg:block sticky top-32 h-fit space-y-12">
           <div className="space-y-4">
              <h5 className="text-[10px] font-mono font-black text-white/20 uppercase tracking-[0.4em] px-4">Fundamentals</h5>
              <div className="space-y-1">
                 {['Authentication', 'Error Handling', 'Rate Limiting', 'Versioning'].map((t, i) => (
                   <div key={i} className="px-4 py-3 rounded-xl hover:bg-white/5 text-sm font-medium text-white/40 hover:text-white cursor-pointer transition-all">
                     {t}
                   </div>
                 ))}
              </div>
           </div>

           <div className="space-y-4">
              <h5 className="text-[10px] font-mono font-black text-white/20 uppercase tracking-[0.4em] px-4">Endpoints</h5>
              <div className="space-y-1">
                 {['Sessions', 'Ingestion', 'Analytics', 'Signals', 'Identity Rotate', 'Webhooks'].map((t, i) => (
                   <div key={i} className="px-4 py-3 rounded-xl hover:bg-white/5 text-sm font-medium text-white/40 hover:text-white cursor-pointer transition-all flex items-center justify-between group">
                     {t}
                     {i === 1 && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10B981]" />}
                   </div>
                 ))}
              </div>
           </div>
        </aside>

        {/* API Details Section */}
        <section className="space-y-32">
           
           {/* Section intro */}
           <div className="max-w-3xl space-y-8">
              <h2 className="text-4xl font-display font-black tracking-tight underline-gradient">Authentication Logic</h2>
              <p className="text-xl text-white/40 leading-relaxed font-body">
                All requests to Cognera API nodes must carry a scoped bearer token. For production environments, we recommend using rotating secrets synchronized via our <span className="text-indigo-400">Security Webhooks</span>.
              </p>
              
              <div className="p-8 rounded-3xl bg-indigo-500/05 border border-indigo-500/20 flex items-center gap-8 relative overflow-hidden group">
                 <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity"><Lock size={48} /></div>
                 <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 border border-indigo-500/20">
                    <Key size={24} />
                 </div>
                 <div className="flex-1">
                    <h4 className="text-lg font-display font-black mb-1 text-indigo-100">Bearer Token Auth</h4>
                    <p className="text-sm font-body text-white/30">Authorization: Bearer {'{YOUR_API_KEY}'}</p>
                 </div>
                 <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white font-display font-black text-[10px] uppercase tracking-widest hover:bg-indigo-500 transition-all">
                   Manage Keys
                 </button>
              </div>
           </div>

           {/* Endpoint Group */}
           <div className="space-y-16">
              <div className="flex items-center gap-6">
                 <h3 className="text-base font-mono font-black uppercase tracking-[0.4em] text-white/20 whitespace-nowrap">Ingestion Endpoints</h3>
                 <div className="h-px w-full bg-white/5" />
              </div>

              <div className="grid gap-8">
                 {endpoints.map((endpoint, i) => (
                   <div key={i} className="group rounded-[2.5rem] bg-white/02 border border-white/5 hover:border-white/10 transition-all duration-500 overflow-hidden">
                      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-8">
                         
                         {/* Description Side */}
                         <div className="p-10 md:p-14 space-y-8">
                            <div className="flex items-center gap-4">
                               <span className={`px-3 py-1 rounded-lg text-[10px] font-mono font-black tracking-widest uppercase ${endpoint.method === 'GET' ? 'bg-emerald-500 text-midnight-navy' : 'bg-indigo-500 text-white'}`}>
                                  {endpoint.method}
                               </span>
                               <span className="font-mono text-sm font-bold text-white/60 tracking-tight">{endpoint.path}</span>
                            </div>
                            
                            <h4 className="text-2xl font-display font-black text-white group-hover:text-indigo-400 transition-colors">Endpoint Capabilities</h4>
                            <p className="text-sm font-body text-white/40 leading-relaxed font-medium">
                               {endpoint.desc}
                            </p>
                            
                            <div className="space-y-4 pt-6 border-t border-white/5">
                               <div className="text-[10px] font-mono font-black text-white/20 uppercase tracking-widest">Global Parameters</div>
                               <div className="flex flex-wrap gap-3">
                                  {endpoint.params.split(',').map((p, idx) => (
                                    <div key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-[10px] font-mono text-white/60 font-bold tracking-tight">
                                       {p.trim()}
                                    </div>
                                  ))}
                               </div>
                            </div>
                         </div>

                         {/* Code Side */}
                         <div className="bg-[#0B1D2E] p-10 md:p-14 border-l border-white/5 relative">
                            <div className="absolute top-6 right-6 flex gap-4">
                               <button className="text-white/20 hover:text-white transition-colors"><Copy size={16} /></button>
                               <Settings size={16} className="text-white/20" />
                            </div>
                            <div className="font-mono text-sm leading-relaxed space-y-2">
                               <div className="text-indigo-400">curl <div className="inline text-white">--request <span className="text-emerald-400 uppercase">{endpoint.method}</span> \</div></div>
                               <div className="text-indigo-400 pl-4">--url <span className="text-white">&quot;https://api.cognera.io{endpoint.path}&quot; \</span></div>
                               <div className="text-indigo-400 pl-4">--header <span className="text-white">&quot;Authorization: Bearer cg_prod_...&quot; \</span></div>
                               {endpoint.method === 'POST' && (
                                 <div className="text-indigo-400 pl-4">--data <span className="text-white">{`'{ "node_id": "global_01" }'`}</span></div>
                               )}
                            </div>
                            
                            <div className="mt-12 space-y-6">
                               <div className="flex items-center justify-between text-[10px] font-mono font-black text-white/20 uppercase tracking-widest border-b border-white/5 pb-3">
                                  <span>Response Schema</span>
                                  <span className="text-emerald-500">200 OK</span>
                               </div>
                               <div className="font-mono text-[11px] text-indigo-200/40">
                                  {`{ "success": true, "data": { "signals": [...] } }`}
                               </div>
                            </div>
                         </div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
        </section>
      </div>

      <Footer dark={true} />
    </main>
  )
}
