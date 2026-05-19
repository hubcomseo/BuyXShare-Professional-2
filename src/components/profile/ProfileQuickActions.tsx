import React from 'react';
import { LucideIcon } from 'lucide-react';
import { CaptionText } from '../ui/Typography';
import { cn } from '../../lib/utils';

interface QuickAction {
  label: string;
  icon: LucideIcon;
  path: string;
  color: string;
}

interface ProfileQuickActionsProps {
  actions: QuickAction[];
  onActionClick: (path: string) => void;
}

export const ProfileQuickActions: React.FC<ProfileQuickActionsProps> = ({
  actions,
  onActionClick
}) => {
  return (
    <div className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x no-scrollbar -mx-4 px-4 font-heading">
      {actions.map((action, i) => (
        <div 
          key={i}
          onClick={() => onActionClick(action.path)}
          className="flex flex-col items-center gap-3 shrink-0 snap-center group cursor-pointer active:scale-95 transition-all w-[88px]"
        >
           <div className={cn("w-20 h-20 rounded-[2rem] flex items-center justify-center shadow-sm border transition-all group-hover:shadow-md", action.color)}>
              <action.icon size={26} strokeWidth={2.2} />
           </div>
           <CaptionText weight={700} className="text-[10px] text-text-primary text-center px-1 leading-tight uppercase tracking-tight">{action.label}</CaptionText>
        </div>
      ))}
      <div className="w-px shrink-0" />
    </div>
  );
};
