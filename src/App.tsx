/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Link as LinkIcon, 
  BarChart3, 
  Settings, 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Search, 
  Bell, 
  User, 
  ChevronRight, 
  CheckCircle2, 
  Clock, 
  XCircle,
  Smartphone,
  Globe,
  ShieldCheck,
  Zap,
  Menu,
  X
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from './lib/utils';
import { Transaction, PaymentLink, TransactionStatus } from './types';

// --- Mock Data ---

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'TX1001', amount: 45000, currency: 'MWK', status: 'paid', customerName: 'Chifundo Banda', customerPhone: '+265 888 123 456', method: 'Airtel Money', date: '2024-03-26 14:20' },
  { id: 'TX1002', amount: 12000, currency: 'MWK', status: 'pending', customerName: 'Limbani Phiri', customerPhone: '+265 999 789 012', method: 'TNM Mpamba', date: '2024-03-26 15:45' },
  { id: 'TX1003', amount: 85000, currency: 'MWK', status: 'paid', customerName: 'Tiwonge Mwale', customerPhone: '+265 881 456 789', method: 'Bank Transfer', date: '2024-03-25 09:10' },
  { id: 'TX1004', amount: 5000, currency: 'MWK', status: 'failed', customerName: 'Kondwani Chirwa', customerPhone: '+265 992 321 654', method: 'Airtel Money', date: '2024-03-25 11:30' },
  { id: 'TX1005', amount: 25000, currency: 'MWK', status: 'paid', customerName: 'Memory Gondwe', customerPhone: '+265 884 987 654', method: 'TNM Mpamba', date: '2024-03-24 16:20' },
];

const MOCK_CHART_DATA = [
  { name: 'Mon', amount: 120000 },
  { name: 'Tue', amount: 185000 },
  { name: 'Wed', amount: 150000 },
  { name: 'Thu', amount: 210000 },
  { name: 'Fri', amount: 280000 },
  { name: 'Sat', amount: 190000 },
  { name: 'Sun', amount: 140000 },
];

const MOCK_PAYMENT_LINKS: PaymentLink[] = [
  { id: 'PL1', title: 'Standard Consultation', amount: 15000, description: '30-minute professional consultation fee', slug: 'standard-consult', createdAt: '2024-03-10' },
  { id: 'PL2', title: 'Custom Order Payment', amount: null, description: 'Flexible payment for custom furniture orders', slug: 'custom-order', createdAt: '2024-03-15' },
];

// --- Components ---

const StatusBadge = ({ status }: { status: TransactionStatus }) => {
  const styles = {
    paid: 'bg-emerald-50 text-emerald-800 border-emerald-100',
    pending: 'bg-amber-50 text-amber-800 border-amber-100',
    failed: 'bg-rose-50 text-rose-800 border-rose-100',
  };
  
  const icons = {
    paid: <CheckCircle2 className="w-3 h-3 mr-1.5" />,
    pending: <Clock className="w-3 h-3 mr-1.5" />,
    failed: <XCircle className="w-3 h-3 mr-1.5" />,
  };

  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider border flex items-center w-fit uppercase", styles[status])}>
      {icons[status]}
      {status}
    </span>
  );
};

const DashboardOverview = () => {
  return (
    <div className="space-y-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: 'Total Volume', value: 'MWK 1,245,000', change: '+12.5%', icon: <BarChart3 className="text-mido-primary" /> },
          { label: 'Successful Payments', value: '142', change: '+8.2%', icon: <CheckCircle2 className="text-mido-primary" /> },
          { label: 'Settled to Bank', value: 'MWK 890,000', change: 'Next: Mar 28', icon: <ArrowUpRight className="text-mido-primary" /> },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)]"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-2.5 bg-emerald-50 rounded-xl">{stat.icon}</div>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">{stat.change}</span>
            </div>
            <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.1em] mb-1">{stat.label}</p>
            <h3 className="text-3xl font-serif font-bold text-mido-secondary">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-serif font-bold text-mido-secondary">Revenue Overview</h3>
            <select className="text-[11px] font-bold uppercase tracking-wider border-none bg-gray-50 rounded-xl px-4 py-2 outline-none cursor-pointer">
              <option>Last 7 days</option>
              <option>Last 30 days</option>
            </select>
          </div>
          <div className="h-[320px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_CHART_DATA}>
                <defs>
                  <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#064E3B" stopOpacity={0.08}/>
                    <stop offset="95%" stopColor="#064E3B" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f5" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 600}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 11, fill: '#9ca3af', fontWeight: 600}} tickFormatter={(v) => `K${v/1000}k`} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '12px' }}
                  labelStyle={{ fontWeight: 700, marginBottom: '4px', fontSize: '12px' }}
                  formatter={(v: number) => [`MWK ${v.toLocaleString()}`, 'Revenue']}
                />
                <Area type="monotone" dataKey="amount" stroke="#064E3B" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)]">
          <h3 className="text-xl font-serif font-bold text-mido-secondary mb-8">Recent Activity</h3>
          <div className="space-y-6">
            {MOCK_TRANSACTIONS.slice(0, 4).map((tx, i) => (
              <div key={i} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-11 h-11 rounded-2xl flex items-center justify-center transition-all",
                    tx.status === 'paid' ? "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white" : "bg-gray-50 text-gray-400"
                  )}>
                    {tx.status === 'paid' ? <ArrowDownLeft size={20} /> : <Clock size={20} />}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">{tx.customerName}</p>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-gray-800">K{tx.amount.toLocaleString()}</p>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{tx.method}</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-10 py-3 text-xs font-bold uppercase tracking-[0.2em] text-mido-primary hover:bg-emerald-50 rounded-2xl transition-all border border-emerald-100">
            View Ledger
          </button>
        </div>
      </div>
    </div>
  );
};

const TransactionsView = () => {
  return (
    <div className="bg-white rounded-[32px] border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] overflow-hidden">
      <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-serif font-bold text-mido-secondary">Transaction Ledger</h3>
          <p className="text-xs text-gray-400 font-medium mt-1">A complete record of all merchant activity.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input 
              type="text" 
              placeholder="Search Ledger..." 
              className="pl-11 pr-6 py-2.5 bg-gray-50 border-none rounded-2xl text-xs font-medium focus:ring-2 focus:ring-mido-primary/10 outline-none w-full md:w-72"
            />
          </div>
          <button className="p-2.5 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors text-gray-500">
            <Settings className="w-4 h-4" />
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50/50 text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">
              <th className="px-8 py-5">Reference</th>
              <th className="px-8 py-5">Counterparty</th>
              <th className="px-8 py-5">Volume</th>
              <th className="px-8 py-5">Channel</th>
              <th className="px-8 py-5">Status</th>
              <th className="px-8 py-5">Timestamp</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {MOCK_TRANSACTIONS.map((tx) => (
              <tr key={tx.id} className="hover:bg-gray-50/30 transition-colors cursor-pointer group">
                <td className="px-8 py-5 text-[11px] font-mono font-bold text-gray-400">{tx.id}</td>
                <td className="px-8 py-5">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-gray-800">{tx.customerName}</span>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{tx.customerPhone}</span>
                  </div>
                </td>
                <td className="px-8 py-5 text-sm font-bold text-mido-secondary">MWK {tx.amount.toLocaleString()}</td>
                <td className="px-8 py-5 text-[11px] font-bold text-gray-500 uppercase tracking-wider">{tx.method}</td>
                <td className="px-8 py-5">
                  <StatusBadge status={tx.status} />
                </td>
                <td className="px-8 py-5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">{tx.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const PaymentLinksView = () => {
  return (
    <div className="space-y-10">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-serif font-bold text-mido-secondary">Payment Links</h2>
          <p className="text-sm text-gray-400 font-medium mt-1">Generate elegant payment experiences for your clients.</p>
        </div>
        <button className="flex items-center gap-2 bg-mido-primary text-white px-6 py-3 rounded-2xl font-bold text-sm hover:scale-[1.02] transition-all shadow-xl shadow-mido-primary/20">
          <Plus size={18} />
          Generate Link
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {MOCK_PAYMENT_LINKS.map((link) => (
          <motion.div 
            key={link.id}
            whileHover={{ y: -6 }}
            className="bg-white p-8 rounded-[32px] border border-gray-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity">
              <button className="p-2.5 hover:bg-gray-50 rounded-xl text-gray-400 transition-colors">
                <Settings size={18} />
              </button>
            </div>
            
            <div className="p-3.5 bg-emerald-50 rounded-2xl text-mido-primary w-fit mb-8">
              <LinkIcon size={24} />
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-mido-secondary">{link.title}</h3>
            <p className="text-sm text-gray-400 font-medium mt-2 leading-relaxed max-w-[80%]">{link.description}</p>
            
            <div className="mt-10 flex items-center justify-between">
              <div>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mb-1">Valuation</p>
                <p className="text-2xl font-bold text-mido-secondary">
                  {link.amount ? `MWK ${link.amount.toLocaleString()}` : 'Variable'}
                </p>
              </div>
              <button className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-mido-primary bg-emerald-50 px-5 py-2.5 rounded-xl hover:bg-mido-primary hover:text-white transition-all">
                Copy URL
                <ArrowUpRight size={14} />
              </button>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-50 flex items-center gap-2 text-[10px] font-bold text-gray-300 uppercase tracking-widest">
              <Clock size={12} />
              Initiated {link.createdAt}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const LandingPage = ({ onGetStarted }: { onGetStarted: () => void }) => {
  return (
    <div className="min-h-screen bg-mido-paper selection:bg-mido-primary/20">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-mido-paper/80 backdrop-blur-md border-b border-gray-100/50">
        <div className="max-w-7xl mx-auto px-8 h-24 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-mido-primary rounded-2xl flex items-center justify-center text-mido-accent font-serif font-black text-2xl italic shadow-lg shadow-mido-primary/20">M</div>
            <span className="text-2xl font-serif font-black tracking-tighter text-mido-secondary">MIDO</span>
          </div>
          <div className="hidden lg:flex items-center gap-12 text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400">
            <a href="#" className="hover:text-mido-primary transition-colors">Infrastructure</a>
            <a href="#" className="hover:text-mido-primary transition-colors">Prestige</a>
            <a href="#" className="hover:text-mido-primary transition-colors">Intelligence</a>
            <a href="#" className="hover:text-mido-primary transition-colors">Heritage</a>
          </div>
          <div className="flex items-center gap-6">
            <button onClick={onGetStarted} className="hidden sm:block text-[11px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-mido-primary transition-colors">Sign In</button>
            <button 
              onClick={onGetStarted}
              className="bg-mido-primary text-white px-8 py-3.5 rounded-full text-[11px] font-bold uppercase tracking-[0.2em] hover:scale-105 transition-all shadow-2xl shadow-mido-primary/30"
            >
              Initialize
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-52 pb-32 px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 bg-emerald-50 text-mido-primary px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] mb-10 border border-emerald-100">
              <ShieldCheck size={14} />
              Regulated Financial Infrastructure
            </div>
            <h1 className="text-7xl md:text-8xl font-serif font-bold leading-[0.85] tracking-tighter text-mido-secondary mb-10">
              PRESTIGE <br />
              <span className="text-mido-primary italic font-light">PAYMENTS.</span>
            </h1>
            <p className="text-xl text-gray-500 mb-12 max-w-lg leading-relaxed font-medium">
              The premier financial backbone for Malawi's leading enterprises. Secure, intelligent, and deeply integrated into the local economy.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <button 
                onClick={onGetStarted}
                className="bg-mido-secondary text-white px-10 py-5 rounded-3xl font-bold text-sm uppercase tracking-[0.2em] hover:scale-105 transition-all flex items-center justify-center gap-3 shadow-2xl shadow-black/20"
              >
                Open Account
                <ChevronRight size={18} />
              </button>
              <button className="border-2 border-gray-100 text-gray-400 px-10 py-5 rounded-3xl font-bold text-sm uppercase tracking-[0.2em] hover:bg-gray-50 transition-colors">
                Documentation
              </button>
            </div>
            
            <div className="mt-20 flex items-center gap-8">
              <div className="flex -space-x-4">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-mido-paper bg-gray-100 overflow-hidden shadow-sm">
                    <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <div>
                <p className="text-sm font-bold text-mido-secondary">Trusted by 500+ Enterprises</p>
                <p className="text-xs text-gray-400 font-medium">Processing MWK 2B+ Monthly</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-mido-secondary rounded-[60px] p-6 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] border-[12px] border-mido-secondary/10 aspect-[9/16] max-w-[360px] mx-auto overflow-hidden relative">
              <div className="bg-mido-paper h-full rounded-[40px] overflow-hidden flex flex-col">
                <div className="p-8 bg-mido-primary text-white">
                  <div className="flex justify-between items-start mb-10">
                    <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center font-serif font-black italic">M</div>
                    <div className="w-10 h-6 bg-white/20 rounded-md"></div>
                  </div>
                  <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.2em]">Authorized Request</p>
                  <h4 className="text-3xl font-serif font-bold mt-2 tracking-tight">K 125,000</h4>
                  <div className="mt-8 flex items-center gap-2 text-[10px] font-bold opacity-60 uppercase tracking-widest">
                    <ShieldCheck size={12} />
                    Secured by Mido Protocol
                  </div>
                </div>
                <div className="p-8 flex-1 flex flex-col gap-6">
                  <p className="text-[10px] font-bold text-gray-300 uppercase tracking-[0.2em]">Settlement Channel</p>
                  <div className="p-5 border-2 border-mido-primary bg-emerald-50 rounded-3xl flex items-center justify-between transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-red-600 rounded-2xl shadow-lg shadow-red-600/20"></div>
                      <span className="font-bold text-mido-secondary text-sm">Airtel Money</span>
                    </div>
                    <CheckCircle2 className="text-mido-primary" size={20} />
                  </div>
                  <div className="p-5 border-2 border-gray-50 rounded-3xl flex items-center justify-between opacity-50">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-emerald-600 rounded-2xl"></div>
                      <span className="font-bold text-mido-secondary text-sm">TNM Mpamba</span>
                    </div>
                  </div>
                  <div className="mt-auto">
                    <button className="w-full bg-mido-secondary text-white py-5 rounded-3xl font-bold text-xs uppercase tracking-[0.2em] shadow-xl shadow-black/20">
                      Authorize Payment
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/* Ambient glows */}
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-mido-primary/5 rounded-full blur-[100px]"></div>
            <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-mido-accent/10 rounded-full blur-[100px]"></div>
          </motion.div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-32 border-y border-gray-100/50">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 items-center opacity-30 grayscale">
            <div className="text-2xl font-serif font-black italic text-center">Standard Bank</div>
            <div className="text-2xl font-serif font-black italic text-center">National Bank</div>
            <div className="text-2xl font-serif font-black italic text-center">FDH Bank</div>
            <div className="text-2xl font-serif font-black italic text-center">NBS Bank</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end mb-32 gap-12">
            <div className="max-w-2xl">
              <h2 className="text-5xl md:text-6xl font-serif font-bold tracking-tighter text-mido-secondary mb-8">
                ENGINEERED FOR <br />
                <span className="text-mido-primary italic font-light">EXCELLENCE.</span>
              </h2>
              <p className="text-xl text-gray-400 font-medium leading-relaxed">
                We've rebuilt the financial stack from the ground up to serve the unique needs of the Malawian enterprise.
              </p>
            </div>
            <div className="flex gap-4">
              <div className="w-16 h-16 rounded-full border border-gray-100 flex items-center justify-center text-gray-300">
                <ChevronRight className="rotate-180" />
              </div>
              <div className="w-16 h-16 rounded-full border border-mido-primary flex items-center justify-center text-mido-primary">
                <ChevronRight />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { icon: <LinkIcon size={32} />, title: 'Bespoke Links', desc: 'Generate high-conversion payment experiences that reflect your brand identity.' },
              { icon: <ShieldCheck size={32} />, title: 'Escrow Protocol', desc: 'Secure high-value transactions with our proprietary trust-based handling system.' },
              { icon: <Zap size={32} />, title: 'Real-time Ledger', desc: 'Every transaction is recorded with millisecond precision for total transparency.' },
            ].map((f, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="w-20 h-20 bg-mido-paper rounded-[32px] flex items-center justify-center text-mido-primary mb-10 group-hover:bg-mido-primary group-hover:text-white transition-all shadow-sm">
                  {f.icon}
                </div>
                <h3 className="text-2xl font-serif font-bold text-mido-secondary mb-4">{f.title}</h3>
                <p className="text-gray-400 font-medium leading-relaxed">{f.desc}</p>
                <div className="mt-8 w-12 h-[2px] bg-gray-100 group-hover:w-24 group-hover:bg-mido-primary transition-all"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-32 bg-mido-secondary text-white">
        <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-4 gap-24">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-10">
              <div className="w-10 h-10 bg-mido-primary rounded-2xl flex items-center justify-center text-mido-accent font-serif font-black text-2xl italic">M</div>
              <span className="text-2xl font-serif font-black tracking-tighter">MIDO</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-12 font-medium leading-relaxed">
              The definitive financial infrastructure for Malawi's digital future. Built with integrity, precision, and local heritage.
            </p>
            <div className="flex gap-6">
              {[1,2,3].map(i => (
                <div key={i} className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-mido-primary transition-colors cursor-pointer">
                  <Globe size={20} className="text-gray-400" />
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-10">Infrastructure</h4>
            <ul className="space-y-6 text-sm font-bold text-gray-300">
              <li><a href="#" className="hover:text-mido-primary transition-colors">Payment Protocol</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Checkout API</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Settlement Engine</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Security Audit</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-500 mb-10">Institution</h4>
            <ul className="space-y-6 text-sm font-bold text-gray-300">
              <li><a href="#" className="hover:text-mido-primary transition-colors">Our Heritage</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Governance</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Compliance</a></li>
              <li><a href="#" className="hover:text-mido-primary transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-8 mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-[10px] font-bold uppercase tracking-[0.3em] text-gray-600">
          <p>© 2024 Mido Technologies Limited. All rights reserved.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

const SidebarItem = ({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) => (
  <button 
    onClick={onClick}
    className={cn(
      "w-full flex items-center gap-4 px-5 py-4 rounded-2xl transition-all font-bold text-[11px] uppercase tracking-[0.15em]",
      active 
        ? "bg-mido-primary text-white shadow-2xl shadow-mido-primary/20" 
        : "text-gray-400 hover:bg-gray-50 hover:text-mido-secondary"
    )}
  >
    {icon}
    <span>{label}</span>
  </button>
);

export default function App() {
  const [view, setView] = useState<'landing' | 'app'>('landing');
  const [activeTab, setActiveTab] = useState<'dashboard' | 'transactions' | 'links'>('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  if (view === 'landing') {
    return <LandingPage onGetStarted={() => setView('app')} />;
  }

  return (
    <div className="min-h-screen bg-mido-paper flex">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-100/50 transition-transform lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full"
      )}>
        <div className="p-8 h-full flex flex-col">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setView('landing')}>
              <div className="w-10 h-10 bg-mido-primary rounded-2xl flex items-center justify-center text-mido-accent font-serif font-black text-2xl italic shadow-lg shadow-mido-primary/20 group-hover:scale-110 transition-transform">M</div>
              <span className="text-2xl font-serif font-black tracking-tighter text-mido-secondary">MIDO</span>
            </div>
            <button className="lg:hidden p-2 hover:bg-gray-50 rounded-xl" onClick={() => setIsSidebarOpen(false)}>
              <X size={20} className="text-gray-400" />
            </button>
          </div>

          <nav className="space-y-3 flex-1">
            <SidebarItem 
              icon={<LayoutDashboard size={18} />} 
              label="Dashboard" 
              active={activeTab === 'dashboard'} 
              onClick={() => setActiveTab('dashboard')} 
            />
            <SidebarItem 
              icon={<CreditCard size={18} />} 
              label="Ledger" 
              active={activeTab === 'transactions'} 
              onClick={() => setActiveTab('transactions')} 
            />
            <SidebarItem 
              icon={<LinkIcon size={18} />} 
              label="Payment Links" 
              active={activeTab === 'links'} 
              onClick={() => setActiveTab('links')} 
            />
            <SidebarItem 
              icon={<BarChart3 size={18} />} 
              label="Intelligence" 
              onClick={() => {}} 
            />
          </nav>

          <div className="pt-8 border-t border-gray-50 space-y-3">
            <SidebarItem icon={<Settings size={18} />} label="Preferences" onClick={() => {}} />
            <div className="p-6 bg-mido-secondary rounded-[32px] mt-6 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-24 h-24 bg-mido-primary/20 rounded-full blur-2xl -mr-8 -mt-8 transition-transform group-hover:scale-150"></div>
              <p className="text-[9px] font-bold text-gray-500 uppercase tracking-[0.3em] mb-2 relative z-10">Merchant Tier</p>
              <p className="text-sm font-serif font-bold text-white relative z-10">Mido Enterprise</p>
              <button className="text-[10px] text-mido-accent font-bold uppercase tracking-widest mt-4 hover:underline relative z-10">Manage Plan</button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="h-24 bg-mido-paper/80 backdrop-blur-md border-b border-gray-100/50 px-10 flex items-center justify-between sticky top-0 z-40">
          <div className="flex items-center gap-6">
            <button className="lg:hidden p-3 hover:bg-gray-100 rounded-2xl transition-colors" onClick={() => setIsSidebarOpen(true)}>
              <Menu size={20} className="text-gray-400" />
            </button>
            <div className="flex flex-col">
              <h1 className="text-2xl font-serif font-bold text-mido-secondary capitalize tracking-tight">{activeTab}</h1>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-0.5">March 27, 2026</p>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-gray-100/50 shadow-sm">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
              <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Protocol Active</span>
            </div>
            <button className="p-3 text-gray-400 hover:text-mido-primary hover:bg-emerald-50 rounded-2xl transition-all relative">
              <Bell size={20} />
              <span className="absolute top-3 right-3 w-2 h-2 bg-mido-accent rounded-full border-2 border-mido-paper"></span>
            </button>
            <div className="h-10 w-[1px] bg-gray-100 mx-2"></div>
            <div className="flex items-center gap-4 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-mido-secondary group-hover:text-mido-primary transition-colors">Furniture Hub Ltd.</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">MIDO-ENT-8821</p>
              </div>
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-gray-400 border border-gray-100 group-hover:border-mido-primary transition-all shadow-sm overflow-hidden">
                <img src="https://picsum.photos/seed/merchant/100/100" alt="Merchant" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="p-10 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {activeTab === 'dashboard' && <DashboardOverview />}
              {activeTab === 'transactions' && <TransactionsView />}
              {activeTab === 'links' && <PaymentLinksView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
