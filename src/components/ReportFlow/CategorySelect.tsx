import React from 'react';
import {
  AlertTriangle,
  Laptop,
  Building2,
  ShieldAlert,
  CreditCard,
  ShoppingBag,
  MoreHorizontal,
  ChevronRight,
} from 'lucide-react';
import { IncidentCategory } from '../../types';

interface CategorySelectProps {
  selectedCategory?: IncidentCategory;
  onSelectCategory: (category: IncidentCategory) => void;
  onBack: () => void;
}

export const CategorySelect: React.FC<CategorySelectProps> = ({
  selectedCategory,
  onSelectCategory,
  onBack,
}) => {
  const categories: {
    name: IncidentCategory;
    description: string;
    icon: React.ReactNode;
  }[] = [
    {
      name: 'Fraud',
      description: 'General deceptive practices for financial or personal gain.',
      icon: <AlertTriangle className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Online Scam',
      description: 'Phishing, romance scams, or fraudulent e-commerce activity.',
      icon: <Laptop className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Banking Fraud',
      description: 'Unauthorized transactions, ATM fraud, or compromised accounts.',
      icon: <Building2 className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Cybercrime',
      description: 'Hacking, malware, ransomware, or network breaches.',
      icon: <ShieldAlert className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Identity Theft',
      description: 'Stolen personal information used for fraudulent purposes.',
      icon: <CreditCard className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Theft',
      description: 'Physical stealing of property, vehicles, or personal items.',
      icon: <ShoppingBag className="w-6 h-6 text-[#002045]" />,
    },
    {
      name: 'Other',
      description: 'Any incident that does not fit into the categories above.',
      icon: <MoreHorizontal className="w-6 h-6 text-[#002045]" />,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f8f9ff] text-[#0b1c30] flex flex-col font-['Inter',sans-serif]">
      {/* Main Container */}
      <main className="px-5 md:px-8 py-6 max-w-2xl mx-auto w-full pb-28">
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#002045] mb-2 tracking-tight">
            What would you like to report?
          </h1>
          <p className="text-sm sm:text-base text-[#43474e] leading-relaxed">
            Select the category that best describes the incident to ensure it is routed correctly.
          </p>
        </div>

        {/* Category List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat.name;
            const isFullWidth = cat.name === 'Other';
            return (
              <button
                key={cat.name}
                onClick={() => onSelectCategory(cat.name)}
                className={`group flex items-start p-4 bg-white rounded-xl shadow-[0_4px_12px_rgba(0,32,69,0.04)] border transition-all text-left w-full active:scale-98 ${
                  isFullWidth ? 'sm:col-span-2' : ''
                } ${
                  isSelected
                    ? 'border-[#002045] ring-2 ring-[#002045]/15 bg-[#eff4ff]'
                    : 'border-[#c4c6cf]/30 hover:border-[#002045] hover:shadow-md'
                }`}
              >
                <div className="bg-[#eff4ff] p-2.5 rounded-lg text-[#002045] mr-3.5 group-hover:bg-[#1a365d] group-hover:text-white transition-colors shrink-0">
                  {cat.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-[#002045] mb-1">
                      {cat.name}
                    </h3>
                    <ChevronRight className="w-4 h-4 text-[#c4c6cf] group-hover:text-[#002045] group-hover:translate-x-0.5 transition-all" />
                  </div>
                  <p className="text-xs sm:text-sm text-[#43474e] leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
};
