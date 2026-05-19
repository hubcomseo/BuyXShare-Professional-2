import React from 'react';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Text, CaptionText } from '../ui/Typography';
import { cn } from '../../lib/utils';
import { Language } from '../../lib/i18n';

interface MenuItem {
  label: string;
  icon: LucideIcon;
  path?: string;
  isLanguage?: boolean;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

interface ProfileMenuProps {
  sections: MenuSection[];
  language: Language;
  onLanguageChange: (lang: Language) => void;
  onItemClick: (path: string) => void;
}

import { SettingsItem } from '../ui/SettingsItem';

export const ProfileMenu: React.FC<ProfileMenuProps> = ({
  sections,
  language,
  onLanguageChange,
  onItemClick
}) => {
  return (
    <div className="space-y-6 pt-2">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-3">
          <div className="flex items-center gap-2 px-1">
             <div className="h-4 w-1 bg-text-disabled rounded-full opacity-30" />
             <CaptionText weight={800} className="text-text-muted uppercase tracking-[0.15em] text-[10px] font-heading">{section.title}</CaptionText>
          </div>
          
          <div className="bg-surface rounded-3xl border border-border-subtle shadow-sm overflow-hidden divide-y divide-border-subtle">
            {section.items.map((item, i) => (
              <SettingsItem 
                key={i}
                label={item.label}
                icon={item.icon}
                variant="default"
                className="rounded-none border-b-0"
                onClick={!item.isLanguage && item.path ? () => onItemClick(item.path!) : undefined}
                rightSlot={item.isLanguage ? (
                  <div className="flex bg-bg-soft p-1 rounded-xl border border-border-subtle items-center">
                    {(['vi', 'en'] as Language[]).map((l) => (
                      <button
                        key={l}
                        onClick={(e) => {
                          e.stopPropagation();
                          onLanguageChange(l);
                        }}
                        className={cn(
                          "px-3 py-1 rounded-lg text-[9px] font-black uppercase transition-all relative z-10 tracking-widest font-heading min-w-[32px]",
                          language === l ? "text-white" : "text-text-disabled"
                        )}
                      >
                        {l}
                        {language === l && (
                          <motion.div 
                            layoutId="mini-lang-active"
                            className="absolute inset-0 bg-text-primary rounded-lg -z-10 shadow-md"
                            transition={{ type: "spring", stiffness: 300, damping: 30 }}
                          />
                        )}
                      </button>
                    ))}
                  </div>
                ) : undefined}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
