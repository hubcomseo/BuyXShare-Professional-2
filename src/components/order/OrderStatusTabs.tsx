import React from 'react';
import { Button } from '../ui';
import { cn } from '../../lib/utils';
import { PaymentStatus, FulfillmentStatus } from '../../types/order';

export type TabStatus = 'all' | PaymentStatus | FulfillmentStatus;

interface OrderStatusTabsProps {
  activeTab: TabStatus;
  setActiveTab: (tab: TabStatus) => void;
  tabs: { id: string; label: string; count: number; icon: React.ReactNode }[];
}

export const OrderStatusTabs = ({ activeTab, setActiveTab, tabs }: OrderStatusTabsProps) => {
  return (
    <div className="overflow-x-auto no-scrollbar mx-[-1rem] px-4">
      <div className="flex gap-2 pb-1 snap-x">
        {tabs.map(tab => (
          <div
            key={tab.id}
            onClick={() => setActiveTab(tab.id as TabStatus)}
            className={cn(
               "px-3.5 py-2.5 rounded-[1.25rem] text-[13px] font-bold whitespace-nowrap snap-center transition-all cursor-pointer flex items-center gap-2",
               activeTab === tab.id 
                ? "bg-customer-primary text-white shadow-lg shadow-customer-primary/20 scale-[1.02]" 
                : "bg-transparent text-text-muted hover:text-customer-primary hover:bg-customer-soft/30"
            )}
          >
            {tab.icon && (
               <div className={cn(
                 "transition-colors",
                 activeTab === tab.id ? "text-white" : "text-text-disabled"
               )}>
                 {React.cloneElement(tab.icon as React.ReactElement<any>, { size: 16 })}
               </div>
            )}
            <span>{tab.label}</span>
            {tab.count > 0 && (
              <span className={cn(
                "ml-1 font-black text-[10px] px-1.5 py-0.5 rounded-lg",
                activeTab === tab.id ? "bg-white/20 text-white" : "bg-bg-soft text-text-disabled"
              )}>
                {tab.count}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
