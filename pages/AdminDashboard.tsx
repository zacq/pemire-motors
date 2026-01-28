import React from 'react';
import { Lead } from '../types';
import { Users, MessageSquare, Car, DollarSign } from 'lucide-react';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

// Mock Leads Data
const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'John Doe', phone: '+254 712 345 678', source: 'AIChat', status: 'New', vehicleOfInterest: 'Prado TX-L', createdAt: '2023-10-25' },
  { id: '2', name: 'Jane Smith', phone: '+254 722 111 222', source: 'WhatsApp', status: 'Contacted', vehicleOfInterest: 'Subaru Forester', createdAt: '2023-10-24' },
  { id: '3', name: 'Michael Kim', phone: '+254 733 444 555', source: 'WebForm', status: 'Converted', vehicleOfInterest: 'Mercedes C200', createdAt: '2023-10-23' },
  { id: '4', name: 'Alice Wambui', phone: '+254 711 000 999', source: 'AIChat', status: 'New', budget: '2M - 3M', createdAt: '2023-10-25' },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'];

export const AdminDashboard: React.FC = () => {
  // Simple stats
  const totalLeads = MOCK_LEADS.length;
  const newLeads = MOCK_LEADS.filter(l => l.status === 'New').length;
  const conversionRate = 25; // Mock percentage

  const sourceData = [
    { name: 'AI Chat', value: 2 },
    { name: 'WhatsApp', value: 1 },
    { name: 'Web Form', value: 1 },
  ];

  const statusData = [
    { name: 'New', value: 2 },
    { name: 'Contacted', value: 1 },
    { name: 'Converted', value: 1 },
  ];

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Admin Dashboard</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">Total Leads</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-1">{totalLeads}</h3>
              </div>
              <div className="bg-blue-100 p-2 rounded-lg text-blue-600"><Users size={24} /></div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">New Leads</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-1">{newLeads}</h3>
              </div>
              <div className="bg-orange-100 p-2 rounded-lg text-orange-600"><MessageSquare size={24} /></div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">Vehicles Sold</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-1">12</h3>
              </div>
              <div className="bg-green-100 p-2 rounded-lg text-green-600"><Car size={24} /></div>
            </div>
          </div>
           <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-500 text-sm">Conversion Rate</p>
                <h3 className="text-3xl font-bold text-slate-800 mt-1">{conversionRate}%</h3>
              </div>
              <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><DollarSign size={24} /></div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Lead Sources</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={sourceData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {sourceData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
             <div className="flex justify-center gap-4 text-sm text-gray-600">
                {sourceData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-1">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index] }}></div>
                    {entry.name}
                  </div>
                ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4">Lead Status</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={statusData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: '#f3f4f6' }} />
                  <Bar dataKey="value" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Leads Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <h3 className="font-bold text-lg text-slate-800">Recent Leads</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-gray-50 text-gray-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="p-4">Name</th>
                  <th className="p-4">Phone</th>
                  <th className="p-4">Vehicle/Interest</th>
                  <th className="p-4">Source</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {MOCK_LEADS.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50 transition">
                    <td className="p-4 font-medium text-slate-800">{lead.name}</td>
                    <td className="p-4 text-gray-600">{lead.phone}</td>
                    <td className="p-4 text-gray-600">{lead.vehicleOfInterest || lead.budget || '-'}</td>
                    <td className="p-4">
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600 border border-blue-100">
                        {lead.source}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        lead.status === 'New' ? 'bg-orange-50 text-orange-600 border border-orange-100' :
                        lead.status === 'Converted' ? 'bg-green-50 text-green-600 border border-green-100' :
                        'bg-gray-100 text-gray-600'
                      }`}>
                        {lead.status}
                      </span>
                    </td>
                    <td className="p-4 text-gray-400 text-sm">{lead.createdAt}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
