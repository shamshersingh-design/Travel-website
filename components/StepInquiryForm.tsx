import React, { useState } from 'react';
import { Send, MapPin, Calendar, DollarSign, User, Phone, Mail, ChevronRight, ChevronLeft, CheckCircle } from 'lucide-react';
import { Inquiry } from '../types';

interface StepInquiryFormProps {
  onSubmit: (inquiry: Omit<Inquiry, 'id' | 'createdAt' | 'status'>) => void;
  prefilledDestination?: string;
}

const StepInquiryForm: React.FC<StepInquiryFormProps> = ({ onSubmit, prefilledDestination }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    destination: prefilledDestination || '',
    budget: '',
    travelDate: '',
    message: '',
    travelers: '2'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    // Move to success step
    setStep(5);
  };

  const progress = (step / 4) * 100;

  return (
    <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-2xl mx-auto my-8 border border-gray-100">
      {/* Progress Bar */}
      {step < 5 && (
        <div className="bg-gray-100 h-2 w-full">
          <div 
            className="bg-blue-600 h-full transition-all duration-500 ease-out" 
            style={{ width: `${Math.min(progress, 100)}%` }}
          ></div>
        </div>
      )}

      <div className="p-8">
        {step < 5 && (
          <div className="mb-6">
            <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Step {step} of 4</span>
            <h2 className="text-2xl font-bold text-gray-900 mt-1">
              {step === 1 && "Where & When?"}
              {step === 2 && "Budget & Travelers"}
              {step === 3 && "Personalize Your Trip"}
              {step === 4 && "Contact Details"}
            </h2>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Step 1: Destination & Date */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <MapPin size={18} className="text-blue-500" /> Dream Destination
                </label>
                <input
                  required
                  type="text"
                  name="destination"
                  value={formData.destination}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="e.g. Kyoto, Paris, Bali"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Calendar size={18} className="text-blue-500" /> Preferred Start Date
                </label>
                <input
                  type="date"
                  name="travelDate"
                  value={formData.travelDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>
            </div>
          )}

          {/* Step 2: Budget & Travelers */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <User size={18} className="text-blue-500" /> Number of Travelers
                </label>
                <input
                  type="number"
                  name="travelers"
                  min="1"
                  value={formData.travelers}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <DollarSign size={18} className="text-blue-500" /> Budget Range (USD)
                </label>
                <select
                  name="budget"
                  value={formData.budget}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                >
                  <option value="">Select Range</option>
                  <option value="1000-3000">$1,000 - $3,000</option>
                  <option value="3000-5000">$3,000 - $5,000</option>
                  <option value="5000-10000">$5,000 - $10,000</option>
                  <option value="10000+">$10,000+</option>
                </select>
              </div>
            </div>
          )}

          {/* Step 3: Message */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700">Tell us about your interests, special occasions, or preferences.</label>
                <textarea
                  required
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="We love history, food, and hiking. This is for our honeymoon..."
                ></textarea>
              </div>
            </div>
          )}

          {/* Step 4: Contact Info */}
          {step === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <User size={18} className="text-blue-500" /> Full Name
                </label>
                <input
                  required
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Mail size={18} className="text-blue-500" /> Email Address
                </label>
                <input
                  required
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="john@example.com"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Phone size={18} className="text-blue-500" /> Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-gray-50 focus:bg-white"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
            </div>
          )}

          {/* Success State */}
          {step === 5 && (
            <div className="text-center py-12 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Inquiry Received!</h3>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Thank you for choosing TravelAdminAI. One of our luxury travel specialists will be in touch with a custom itinerary shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  setFormData({name: '', email: '', phone: '', destination: '', budget: '', travelDate: '', message: '', travelers: '2'});
                }}
                className="bg-gray-900 text-white px-8 py-3 rounded-full hover:bg-gray-800 transition-colors font-medium"
              >
                Plan Another Trip
              </button>
            </div>
          )}

          {/* Navigation Buttons */}
          {step < 5 && (
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={prevStep}
                  className="flex items-center gap-2 text-gray-500 hover:text-gray-800 px-4 py-2 rounded-lg transition-colors font-medium"
                >
                  <ChevronLeft size={18} /> Back
                </button>
              ) : (
                <div></div>
              )}

              {step < 4 ? (
                <button
                  type="button"
                  onClick={nextStep}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-blue-500/30 transition-all font-bold"
                >
                  Next Step <ChevronRight size={18} />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-green-500/30 transition-all font-bold"
                >
                  Submit Inquiry <Send size={18} />
                </button>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export default StepInquiryForm;