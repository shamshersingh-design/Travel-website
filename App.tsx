import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import { NavItem, Inquiry, InquiryStatus, RevenueData, DestinationStat } from './types';
import InquiryForm from './components/InquiryForm';
import InquiryList from './components/InquiryList';
import PublicWebsite from './components/PublicWebsite';
import { RevenueChart, DestinationBubbleChart } from './components/StatsCharts';
import { TrendingUp, Users, CalendarCheck, DollarSign } from 'lucide-react';

// Mock Data
const INITIAL_INQUIRIES: Inquiry[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    email: 'sarah.j@example.com',
    phone: '555-0192',
    destination: 'Bali, Indonesia',
    budget: '3000-5000',
    travelDate: '2024-11-20',
    message: 'Looking for a 2-week honeymoon package. Prefer private villas and cultural excursions.',
    status: InquiryStatus.NEW,
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'm.chen@tech.co',
    phone: '555-0341',
    destination: 'Swiss Alps',
    budget: '10000+',
    travelDate: '2024-12-15',
    message: 'Family ski trip for 4. Need ski-in/ski-out accommodation and lessons for kids.',
    status: InquiryStatus.CONTACTED,
    createdAt: new Date(Date.now() - 86400000).toISOString()
  },
  {
    id: '3',
    name: 'Emma Watson',
    email: 'emma.w@studio.com',
    phone: '555-8822',
    destination: 'Kyoto, Japan',
    budget: '5000-8000',
    travelDate: '2025-03-20',
    message: 'Cherry blossom season tour. Interested in photography spots and traditional tea ceremonies.',
    status: InquiryStatus.BOOKED,
    createdAt: new Date(Date.now() - 172800000).toISOString()
  }
];

const REVENUE_DATA: RevenueData[] = [
  { month: 'Jan', revenue: 4000, inquiries: 24 },
  { month: 'Feb', revenue: 3000, inquiries: 13 },
  { month: 'Mar', revenue: 2000, inquiries: 38 },
  { month: 'Apr', revenue: 2780, inquiries: 39 },
  { month: 'May', revenue: 1890, inquiries: 48 },
  { month: 'Jun', revenue: 2390, inquiries: 38 },
  { month: 'Jul', revenue: 3490, inquiries: 43 },
];

const DESTINATION_DATA: DestinationStat[] = [
  { name: "Bali", value: 400 },
  { name: "Paris", value: 300 },
  { name: "Tokyo", value: 300 },
  { name: "New York", value: 200 },
  { name: "London", value: 200 },
  { name: "Dubai", value: 150 },
  { name: "Rome", value: 150 }
];

const StatCard: React.FC<{ title: string; value: string; icon: any; trend: string }> = ({ title, value, icon: Icon, trend }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
    <div>
      <p className="text-sm text-gray-500 font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
      <p className="text-xs text-green-600 mt-1 font-medium">{trend}</p>
    </div>
    <div className="p-3 bg-blue-50 rounded-lg">
      <Icon className="w-6 h-6 text-blue-600" />
    </div>
  </div>
);

const App: React.FC = () => {
  const [isAdminMode, setIsAdminMode] = useState(false); // Default to Public Website
  const [activeItem, setActiveItem] = useState<NavItem>(NavItem.DASHBOARD);
  const [inquiries, setInquiries] = useState<Inquiry[]>(INITIAL_INQUIRIES);

  const handleNewInquiry = (newInquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => {
    const newInquiry: Inquiry = {
      ...newInquiryData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      status: InquiryStatus.NEW
    };
    setInquiries([newInquiry, ...inquiries]);
  };

  const handleUpdateStatus = (id: string, status: InquiryStatus) => {
    setInquiries(inquiries.map(iq => iq.id === id ? { ...iq, status } : iq));
  };

  const handleUpdateAiData = (id: string, data: { summary?: string, itinerary?: string }) => {
    setInquiries(inquiries.map(iq => iq.id === id ? { 
      ...iq, 
      aiSummary: data.summary || iq.aiSummary, 
      proposedItinerary: data.itinerary || iq.proposedItinerary 
    } : iq));
  };

  const renderAdminContent = () => {
    switch (activeItem) {
      case NavItem.DASHBOARD:
        return (
          <div className="space-y-6 animate-fade-in">
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Revenue" value="$45,231" icon={DollarSign} trend="+12.5% from last month" />
                <StatCard title="Active Inquiries" value={inquiries.length.toString()} icon={Users} trend="+4 new today" />
                <StatCard title="Bookings" value="156" icon={CalendarCheck} trend="+8% conversion rate" />
                <StatCard title="Avg. Package Value" value="$2,400" icon={TrendingUp} trend="+2.1% year over year" />
             </div>
             
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <RevenueChart data={REVENUE_DATA} />
                <DestinationBubbleChart data={DESTINATION_DATA} />
             </div>
          </div>
        );
      case NavItem.INQUIRIES:
        return (
          <InquiryList 
            inquiries={inquiries} 
            onUpdateStatus={handleUpdateStatus} 
            onUpdateAiData={handleUpdateAiData}
          />
        );
      case NavItem.NEW_INQUIRY:
        return <InquiryForm onSubmit={(data) => {
            handleNewInquiry(data);
            alert("Inquiry added to database.");
            setActiveItem(NavItem.INQUIRIES);
        }} />;
      case NavItem.PACKAGES:
        return (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 bg-white rounded-xl shadow-sm border border-gray-100 p-12">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <span className="text-2xl">📦</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-700">Package Management</h3>
                <p>Manage the packages visible on the public site here.</p>
            </div>
        );
      default:
        return <div>Select an item</div>;
    }
  };

  if (!isAdminMode) {
    return (
      <PublicWebsite 
        onAdminClick={() => setIsAdminMode(true)} 
        onSubmitInquiry={handleNewInquiry}
      />
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar 
        activeItem={activeItem} 
        onNavigate={setActiveItem} 
        onViewWebsite={() => setIsAdminMode(false)}
      />
      
      <main className="ml-64 flex-1 p-8 overflow-y-auto h-screen">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-bold text-slate-800">
                {activeItem === NavItem.NEW_INQUIRY ? 'Quick Inquiry Form' : 
                 activeItem === NavItem.DASHBOARD ? 'Executive Overview' :
                 activeItem.charAt(0) + activeItem.slice(1).toLowerCase()}
            </h2>
            <p className="text-slate-500 text-sm">Welcome back, Admin</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-slate-600 bg-white px-4 py-2 rounded-full shadow-sm border border-slate-200">
                {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold shadow-lg shadow-blue-200">
                AD
            </div>
          </div>
        </header>

        {renderAdminContent()}
      </main>
    </div>
  );
};

export default App;