/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Users, CreditCard, BookOpen, Calendar, ClipboardList, Settings, LogOut, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="flex bg-[#f8fafc] text-[#334155] min-h-screen font-sans">
      {/* Sidebar */}
      <nav className="w-60 bg-[#1e293b] text-slate-300 flex flex-col fixed inset-y-0 left-0">
        <div className="p-8 pb-10 flex items-center gap-2 text-white font-bold text-xl">
          <BookOpen className="text-blue-400 w-6 h-6" />
          <span>EduSync Pro</span>
        </div>

        <div className="flex-1 flex flex-col">
          <NavItem 
            icon={<ClipboardList size={18} />} 
            label="Dashboard" 
            active={activeTab === 'dashboard'} 
            onClick={() => setActiveTab('dashboard')} 
          />
          <NavItem 
            icon={<Users size={18} />} 
            label="Attendance" 
            active={activeTab === 'attendance'} 
            onClick={() => setActiveTab('attendance')} 
          />
          <NavItem 
            icon={<CreditCard size={18} />} 
            label="Fee Management" 
            active={activeTab === 'fees'} 
            onClick={() => setActiveTab('fees')} 
          />
          <NavItem 
            icon={<BookOpen size={18} />} 
            label="Exams & Grading" 
            active={activeTab === 'exams'} 
            onClick={() => setActiveTab('exams')} 
          />
          <NavItem 
            icon={<Calendar size={18} />} 
            label="Teacher Schedule" 
            active={activeTab === 'schedule'} 
            onClick={() => setActiveTab('schedule')} 
          />
          <NavItem 
            icon={<ClipboardList size={18} />} 
            label="Daily Class Diary" 
            active={activeTab === 'diary'} 
            onClick={() => setActiveTab('diary')} 
          />
        </div>

        <div className="mt-auto p-6 space-y-4">
          <div className="pt-4 border-t border-slate-700">
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Subscription Status</p>
            <div className="mt-2 group cursor-pointer">
              <p className="text-white text-sm font-medium">Premium Plan</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Renewing: Oct 12, 2023</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors w-full group">
            <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Sign Out</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="ml-60 flex-1 p-8">
        <header className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-2xl font-semibold text-[#1e293b]">
              {activeTab === 'dashboard' ? 'School Administration Overview' : 
               activeTab === 'fees' ? 'Fee Management & Payments' : 
               activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </h1>
            <p className="text-sm text-[#64748b] mt-1">St. Xavier International School • Academic Year 2023-24</p>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 border border-green-200 text-green-700 rounded-full text-xs font-semibold">
            <CheckCircle2 size={14} />
            <span>Active Subscription</span>
          </div>
        </header>

        {activeTab === 'dashboard' && (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <StatCard 
                label="Overall Attendance" 
                value="94.2%" 
                change="+1.2%" 
                trend="positive" 
                subtext="from last week" 
              />
              <StatCard 
                label="Monthly Fee Collection" 
                value="₹8,45,200" 
                change="82%" 
                trend="neutral" 
                subtext="of target reached" 
              />
              <StatCard 
                label="Active Teachers" 
                value="42 / 45" 
                change="-3" 
                trend="negative" 
                subtext="3 on leave today" 
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-[#e2e8f0] shadow-sm overflow-hidden flex flex-col">
                <div className="px-6 py-4 border-bottom border-[#e2e8f0] flex justify-between items-center bg-slate-50/50">
                  <h2 className="text-sm font-semibold text-[#1e293b]">Recent Fee Transactions</h2>
                  <button onClick={() => setActiveTab('fees')} className="text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors">View All</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#f1f5f9] text-[#64748b]">
                      <tr>
                        <th className="px-6 py-3 font-semibold">Student Name</th>
                        <th className="px-6 py-3 font-semibold">Grade</th>
                        <th className="px-6 py-3 font-semibold">Amount</th>
                        <th className="px-6 py-3 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#e2e8f0]">
                      <TransactionRow name="Arjun Sharma" grade="Class 10-A" amount="₹12,500" status="paid" />
                      <TransactionRow name="Priya Patel" grade="Class 8-C" amount="₹10,200" status="paid" />
                      <TransactionRow name="Rohan Mehta" grade="Class 12-B" amount="₹15,000" status="pending" />
                      <TransactionRow name="Sana Khan" grade="Class 9-A" amount="₹11,800" status="paid" />
                      <TransactionRow name="Vikram Singh" grade="Class 7-B" amount="₹9,500" status="overdue" />
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-[#e2e8f0] shadow-sm flex flex-col">
                <div className="px-6 py-4 border-bottom border-[#e2e8f0] flex justify-between items-center bg-slate-50/50">
                  <h2 className="text-sm font-semibold text-[#1e293b]">Daily Class Diary</h2>
                </div>
                <div className="divide-y divide-slate-100 overflow-y-auto max-h-[400px]">
                  <DiaryEntry 
                    time="10:45 AM" 
                    grade="CLASS 10-A" 
                    text="Mathematics: Completed Chapter 5. Homework assigned: Ex 5.2 (Q1-10)." 
                  />
                  <DiaryEntry 
                    time="09:30 AM" 
                    grade="CLASS 8-C" 
                    text="English Lit: Introduction to 'The Merchant of Venice'. Assigned character study." 
                  />
                  <DiaryEntry 
                    time="08:15 AM" 
                    grade="CLASS 12-B" 
                    text="Physics Lab: Completed experiment on Ohm's Law. Records submitted." 
                  />
                </div>
              </div>
            </div>
          </>
        )}

        {activeTab === 'fees' && <FeeManagementView />}
      </main>
    </div>
  );
}

function FeeManagementView() {
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePayment = () => {
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaymentSuccess(true);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="stat-card md:col-span-1">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">Outstanding Dues</p>
          <h3 className="text-2xl font-bold text-red-600 mt-2">₹24,500</h3>
          <p className="text-[10px] text-slate-400 mt-1">Due by Oct 30, 2023</p>
        </div>
        <div className="stat-card md:col-span-3 bg-blue-50 border-blue-100 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Quick Pay</p>
            <h3 className="text-lg font-semibold text-blue-900 mt-1">Tution Fee - October 2023</h3>
            <p className="text-sm text-blue-700">Amount: ₹12,500</p>
          </div>
          <button 
            onClick={handlePayment}
            disabled={isPaying || paymentSuccess}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-bold shadow-md shadow-blue-200 transition-all disabled:opacity-50"
          >
            {isPaying ? 'Processing...' : paymentSuccess ? 'Paid' : 'Pay Now'}
          </button>
        </div>
      </div>

      {paymentSuccess && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-sm flex items-center gap-3"
        >
          <CheckCircle2 size={18} />
          <span>Payment of ₹12,500 received successfully. Receipt #TXN-94827 sent to registered email.</span>
        </motion.div>
      )}

      <div className="data-card">
        <div className="px-6 py-4 border-b border-[#e2e8f0] bg-slate-50/50">
          <h2 className="text-sm font-semibold text-[#1e293b]">Payment History & Upcoming Dues</h2>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-[#f1f5f9] text-[#64748b]">
            <tr>
              <th className="px-6 py-3 font-semibold">Description</th>
              <th className="px-6 py-3 font-semibold">Due Date</th>
              <th className="px-6 py-3 font-semibold">Amount</th>
              <th className="px-6 py-3 font-semibold">Status</th>
              <th className="px-6 py-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#e2e8f0]">
            <FeeRow 
              title="Tuition Fee - Oct 2023" 
              date="Oct 30, 2023" 
              amount="₹12,500" 
              status={paymentSuccess ? "paid" : "pending"} 
            />
            <FeeRow title="Transport Charges - Oct" date="Oct 30, 2023" amount="₹3,200" status="pending" />
            <FeeRow title="Tuition Fee - Sept 2023" date="Sept 30, 2023" amount="₹12,500" status="paid" />
            <FeeRow title="Examination Fee - Term 1" date="Sept 15, 2023" amount="₹4,500" status="paid" />
            <FeeRow title="Library Dues - Fine" date="Aug 12, 2023" amount="₹300" status="overdue" />
          </tbody>
        </table>
      </div>
    </div>
  );
}

function FeeRow({ title, date, amount, status }: { title: string, date: string, amount: string, status: 'paid' | 'pending' | 'overdue' }) {
  const statusColor = status === 'paid' ? 'bg-green-500' : status === 'pending' ? 'bg-amber-500' : 'bg-red-500';
  
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4 font-medium text-[#1e293b]">{title}</td>
      <td className="px-6 py-4 text-[#64748b]">{date}</td>
      <td className="px-6 py-4 font-semibold text-[#1e293b]">{amount}</td>
      <td className="px-6 py-4">
        <div className="flex items-center gap-2 capitalize">
          <span className={`w-2 h-2 rounded-full ${statusColor}`} />
          {status}
        </div>
      </td>
      <td className="px-6 py-4 text-right">
        {status !== 'paid' && (
          <button className="text-xs font-bold text-blue-600 hover:underline">Pay</button>
        )}
        {status === 'paid' && (
          <button className="text-xs font-bold text-slate-400">Receipt</button>
        )}
      </td>
    </tr>
  );
}


function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex items-center gap-3 py-3.5 px-8 text-sm transition-all cursor-pointer ${
        active 
          ? 'bg-slate-700/50 text-white border-l-4 border-blue-500 font-medium' 
          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
      }`}
    >
      <span className={active ? 'text-blue-400' : ''}>{icon}</span>
      <span>{label}</span>
    </div>
  );
}

function StatCard({ label, value, change, trend, subtext }: { label: string, value: string, change: string, trend: 'positive' | 'negative' | 'neutral', subtext: string }) {
  const trendColor = trend === 'positive' ? 'text-green-500' : trend === 'negative' ? 'text-red-500' : 'text-amber-500';
  
  return (
    <div className="stat-card">
      <p className="text-[10px] font-bold uppercase tracking-wider text-[#64748b]">{label}</p>
      <h3 className="text-2xl font-bold text-[#1e293b] mt-2">{value}</h3>
      <div className="flex items-center gap-1.5 mt-2">
        <span className={`text-xs font-bold ${trendColor}`}>{change}</span>
        <span className="text-[10px] text-[#64748b]">{subtext}</span>
      </div>
    </div>
  );
}

function TransactionRow({ name, grade, amount, status }: { name: string, grade: string, amount: string, status: 'paid' | 'pending' | 'overdue' }) {
  const statusColor = status === 'paid' ? 'bg-green-500' : status === 'pending' ? 'bg-amber-500' : 'bg-red-500';
  
  return (
    <tr className="hover:bg-slate-50/50 transition-colors">
      <td className="px-6 py-4 font-medium text-[#1e293b]">{name}</td>
      <td className="px-6 py-4 text-[#64748b]">{grade}</td>
      <td className="px-6 py-4 font-semibold text-[#1e293b]">{amount}</td>
      <td className="px-6 py-4 capitalize">
        <div className="flex items-center gap-2">
          <span className={`w-2 h-2 rounded-full ${statusColor}`} />
          {status}
        </div>
      </td>
    </tr>
  );
}

function DiaryEntry({ time, grade, text }: { time: string, grade: string, text: string }) {
  return (
    <div className="p-6 hover:bg-slate-50 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{grade}</span>
        <span className="text-[10px] font-bold text-slate-400">{time}</span>
      </div>
      <p className="text-[13px] leading-relaxed text-slate-700">{text}</p>
    </div>
  );
}

