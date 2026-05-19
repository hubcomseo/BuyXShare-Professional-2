import React from 'react';
import { Copy, CheckCircle2, Share2, Globe } from 'lucide-react';
import { Button } from '../../ui/Button';
import { Text, Eyebrow, CaptionText } from '../../ui/Typography';
import { cn } from '../../../lib/utils';

interface PartnerAffiliateLinkBlockProps {
  slug: string;
  partnerId?: string;
  className?: string;
}

export const PartnerAffiliateLinkBlock = ({ slug, partnerId, className }: PartnerAffiliateLinkBlockProps) => {
  const [copied, setCopied] = React.useState(false);
  const baseUrl = window.location.origin;
  const shareUrl = `${baseUrl}/p/${slug}${partnerId ? `?partner=${partnerId}` : ''}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-center gap-2 px-1">
        <Globe size={20} strokeWidth={2} className="text-partner-primary" />
        <Eyebrow color="partner" weight={800} className="uppercase tracking-widest text-[10px]">Affiliate Link</Eyebrow>
      </div>
      
      <div className="bg-bg-soft rounded-3xl p-5 border border-border-subtle space-y-4">
        <div className="bg-white px-4 py-3 rounded-xl border border-border-subtle overflow-hidden">
          <Text className="text-xs text-text-secondary truncate font-mono">
            {shareUrl}
          </Text>
        </div>
        
        <div className="flex gap-3">
          <Button 
            onClick={handleCopy}
            variant={copied ? "soft-partner" : "primary"}
            fullWidth
            className="flex-1 shadow-md font-bold"
            leftIcon={copied ? <CheckCircle2 size={22} strokeWidth={2} /> : <Copy size={22} strokeWidth={2} />}
          >
            {copied ? 'Đã sao chép' : 'Sao chép link'}
          </Button>
          
          <Button
            variant="ghost"
            className="w-12 h-12 flex-shrink-0 bg-white border border-border-subtle p-0 flex items-center justify-center rounded-xl"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: 'Chia sẻ sản phẩm',
                  url: shareUrl
                });
              }
            }}
          >
            <Share2 size={20} className="text-partner-primary" />
          </Button>
        </div>
        
        <CaptionText className="text-center text-text-disabled italic text-[10px]">
          Sử dụng link này để nhận diện khách hàng của bạn
        </CaptionText>
      </div>
    </div>
  );
};
