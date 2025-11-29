import React, { useState } from 'react';
import { Inquiry, InquiryStatus } from '../types';
import { generateItinerary, analyzeInquiryIntent } from '../services/geminiService';
import { Eye, CheckCircle, XCircle, Bot, Map, Loader2, Sparkles } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface InquiryListProps {
  inquiries: Inquiry[];
  onUpdateStatus: (id: string, status: InquiryStatus) => void;
  onUpdateAiData: (id: string, data: { summary?: string, itinerary?: string }) => void;
}

const InquiryList: React.FC<InquiryListProps> = ({ inquiries, onUpdateStatus, onUpdateAiData }) => {
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'itinerary'>('details');

  const handleGenerateItinerary = async (inquiry: Inquiry) => {
    setIsGenerating(true);
    // Parallel execution for better UX
    const [itinerary, analysis] = await Promise.all([
      generateItinerary(inquiry),
      analyzeInquiryIntent(inquiry.message)
    ]);
    
    onUpdateAiData(inquiry.id, { 
      itinerary: itinerary,
      summary: `${analysis.sentiment} sentiment. Priority: ${analysis.priority}. Summary: ${analysis.summary}`
    });
    
    // Update local state if this is the selected one
    if (selectedInquiry?.id === inquiry.id) {
       setSelectedInquiry({ 
         ...inquiry, 
         proposedItinerary: itinerary, 
         aiSummary: `${analysis.sentiment} sentiment. Priority: ${analysis.priority}. Summary: ${analysis.summary}` 
        });
    }
    
    setActiveTab('itinerary');
    setIsGenerating(false);
  };

  const statusColors = {
    [InquiryStatus.NEW]: 'bg-blue-100 text-blue-800',
    [InquiryStatus.CONTACTED]: 'bg-yellow-100 text-yellow-800',
    [InquiryStatus.BOOKED]: 'bg-green-100 text-green-800',
    [InquiryStatus.ARCHIVED]: 'bg-gray-100 text-gray-800',
  };

  return (
    <div className="flex gap-6 h-[calc(100vh-140px)]">
      {/* List Section */}
      <div className="w-1/3 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        <div className="p-4 border-b border-gray-100 bg-gray-50">
          <h3 className="font-semibold text-gray-700">Recent Inquiries ({inquiries.length})</h3>
        </div>
        <div className="overflow-y-auto flex-1 p-2 space-y-2">
          {inquiries.map((inquiry) => (
            <div 
              key={inquiry.id}
              onClick={() => { setSelectedInquiry(inquiry); setActiveTab('details'); }}
              className={`p-4 rounded-lg cursor-pointer border transition-all ${
                selectedInquiry?.id === inquiry.id 
                  ? 'border-blue-500 bg-blue-50 shadow-md' 
                  : 'border-transparent hover:bg-gray-50 hover:border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className="font-bold text-gray-800 truncate">{inquiry.name}</span>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusColors[inquiry.status]}`}>
                  {inquiry.status}
                </span>
              </div>
              <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">
                <Map size={12} /> {inquiry.destination}
              </p>
              <p className="text-xs text-gray-400 line-clamp-2">{inquiry.message}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Section */}
      <div className="w-2/3 bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex flex-col">
        {selectedInquiry ? (
          <>
            <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">{selectedInquiry.name}</h2>
                <div className="text-sm text-gray-500 mt-1 flex gap-4">
                  <span>{selectedInquiry.email}</span>
                  <span>{selectedInquiry.phone}</span>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onUpdateStatus(selectedInquiry.id, InquiryStatus.CONTACTED)}
                  className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-md hover:bg-yellow-200 text-sm font-medium transition-colors"
                >
                  Mark Contacted
                </button>
                 <button 
                  onClick={() => onUpdateStatus(selectedInquiry.id, InquiryStatus.BOOKED)}
                  className="px-3 py-1.5 bg-green-100 text-green-700 rounded-md hover:bg-green-200 text-sm font-medium transition-colors"
                >
                  Mark Booked
                </button>
              </div>
            </div>

            <div className="flex border-b border-gray-200">
               <button 
                onClick={() => setActiveTab('details')}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'details' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
               >
                 Inquiry Details
               </button>
               <button 
                onClick={() => setActiveTab('itinerary')}
                className={`flex-1 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === 'itinerary' ? 'border-blue-500 text-blue-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
               >
                 AI Itinerary & Analysis
               </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50/50">
              {activeTab === 'details' ? (
                <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded-lg border border-gray-100">
                            <label className="text-xs text-gray-400 uppercase font-semibold">Destination</label>
                            <p className="text-lg font-medium text-gray-800">{selectedInquiry.destination}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-100">
                            <label className="text-xs text-gray-400 uppercase font-semibold">Budget</label>
                            <p className="text-lg font-medium text-gray-800">${selectedInquiry.budget}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-100">
                            <label className="text-xs text-gray-400 uppercase font-semibold">Travel Date</label>
                            <p className="text-lg font-medium text-gray-800">{selectedInquiry.travelDate}</p>
                        </div>
                        <div className="bg-white p-4 rounded-lg border border-gray-100">
                            <label className="text-xs text-gray-400 uppercase font-semibold">Submitted</label>
                            <p className="text-lg font-medium text-gray-800">{new Date(selectedInquiry.createdAt).toLocaleDateString()}</p>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-lg border border-gray-100">
                        <label className="text-xs text-gray-400 uppercase font-semibold mb-2 block">Client Message</label>
                        <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{selectedInquiry.message}</p>
                    </div>
                </div>
              ) : (
                <div className="space-y-6">
                   {!selectedInquiry.proposedItinerary && !isGenerating && (
                      <div className="text-center py-12">
                         <Bot className="w-12 h-12 text-blue-300 mx-auto mb-4" />
                         <p className="text-gray-500 mb-6">No itinerary generated yet.</p>
                         <button 
                            onClick={() => handleGenerateItinerary(selectedInquiry)}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-full shadow-lg hover:shadow-xl transition-all font-medium flex items-center gap-2 mx-auto"
                         >
                            <Bot size={18} /> Generate with Gemini
                         </button>
                      </div>
                   )}

                   {isGenerating && (
                      <div className="flex flex-col items-center justify-center py-12">
                        <Loader2 className="w-10 h-10 text-blue-500 animate-spin mb-4" />
                        <p className="text-gray-600 font-medium">Gemini is crafting a personalized itinerary...</p>
                      </div>
                   )}

                   {selectedInquiry.proposedItinerary && !isGenerating && (
                      <div className="space-y-4">
                         {selectedInquiry.aiSummary && (
                            <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-lg mb-6">
                               <h4 className="flex items-center gap-2 text-indigo-800 font-bold text-sm mb-1">
                                  <Sparkles size={14} /> AI Analysis
                               </h4>
                               <p className="text-indigo-700 text-sm">{selectedInquiry.aiSummary}</p>
                            </div>
                         )}
                         <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-200 prose prose-blue max-w-none">
                            <ReactMarkdown>{selectedInquiry.proposedItinerary}</ReactMarkdown>
                         </div>
                         <div className="flex justify-end pt-4">
                             <button 
                                onClick={() => handleGenerateItinerary(selectedInquiry)}
                                className="text-gray-500 hover:text-blue-600 text-sm flex items-center gap-1 transition-colors"
                             >
                                <Bot size={14} /> Regenerate
                             </button>
                         </div>
                      </div>
                   )}
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-400">
            <Eye size={48} className="mb-4 opacity-50" />
            <p>Select an inquiry to view details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default InquiryList;