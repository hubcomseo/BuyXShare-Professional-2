import React, { useState } from 'react';
import { Share2, Copy, CheckCircle2 } from 'lucide-react';
import { SectionTitle, BodyText } from '../ui/Typography';
import { IconButton } from '../ui/IconButton';
import { useToast } from '../toast';
import { cn } from '../../lib/utils';

interface AffiliateLinkCardProps {
  affiliateLink: string;
}

export const AffiliateLinkCard = ({ affiliateLink }: AffiliateLinkCardProps) => {
  const [copied, setCopied] = useState(false);
  const { showToast } = useToast();

  const copyToClipboard = () => {
    navigator.clipboard.writeText(affiliateLink);
    setCopied(true);
    showToast({
      title: 'Đã sao chép link liên kết',
      type: 'copy',
      contentType: 'link'
    });
    setTimeout(() => setCopied(false), 2000);
  };


  return (
    <div className="space-y-3 px-1">
      <div className="flex items-center justify-between">
         <SectionTitle size="sm" className="flex items-center gap-2 font-black italic uppercase tracking-tighter text-xs m-0 text-text-secondary">
            <Share2 size={16} className="text-partner-primary" /> 
            Link chia sẻ
         </SectionTitle>
      </div>
      <div className="flex gap-2 p-1.5 bg-white rounded-2xl border border-border-subtle shadow-sm group hover:border-partner-primary/30 transition-all">
        <div className="flex-1 px-4 py-3 truncate flex items-center select-all whitespace-nowrap overflow-hidden bg-bg-soft/50 rounded-xl border border-border-subtle/30">
           <BodyText size="sm" color="medium" className="truncate font-mono tracking-tight">{affiliateLink}</BodyText>
        </div>
        <IconButton 
          onClick={copyToClipboard}
          icon={copied ? <CheckCircle2 size={24} /> : <Copy size={24} />}
          variant={copied ? "soft-partner" : "secondary"}
          size="icon-md"
          className={cn(
            "rounded-xl transition-all duration-300",
            !copied && "hover:bg-partner-primary hover:text-white"
          )}
          label="Copy referral link"
        />
      </div>
    </div>
  );
};
