import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, ChevronRight, Ticket, AlertCircle, ChevronDown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { LabelText, CaptionText } from '../ui/Typography';
import { Badge } from '../ui/Badge';
import { cn } from '../../lib/utils';
import { RewardTicket } from '../../types/reward';
import { useTranslation } from '../../lib/i18n';

interface OrderTicketGroupProps {
  orderId: string;
  tickets: RewardTicket[];
  defaultOpen?: boolean;
}

export const OrderTicketGroup: React.FC<OrderTicketGroupProps> = ({ 
  orderId, 
  tickets, 
  defaultOpen = false 
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const navigate = useNavigate();
  const { t } = useTranslation();
  
  const winningCount = tickets.filter(t => t.status === 'winner').length;
  const isAllPending = tickets.every(t => t.status === 'pending');
  
  return (
    <div className="bg-white border border-border-subtle rounded-3xl overflow-hidden shadow-sm hover:border-customer-primary/30 transition-all duration-300">
      <div 
        className={cn(
          "p-4 flex items-center justify-between cursor-pointer transition-colors", 
          isOpen ? "bg-bg-soft/50 border-b border-border-subtle" : ""
        )}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-customer-soft flex items-center justify-center text-customer-primary shadow-inner">
            <ShoppingBag size={22} strokeWidth={2} />
          </div>
          <div>
            <LabelText weight={900} color="dark" className="tracking-tighter uppercase italic text-[12px]">ORDER #{orderId.slice(-6)}</LabelText>
            <div className="flex items-center gap-2 mt-0.5">
              <CaptionText weight={800} className="text-text-muted uppercase text-[9.5px] tracking-widest leading-none">
                {tickets.length} {t('rewards_entries')}
              </CaptionText>
              {winningCount > 0 && (
                <Badge variant="reward" size="xxs" uppercase className="animate-pulse h-3.5">
                  {winningCount} {t('rewards_win')}
                </Badge>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn(
            "w-7 h-7 rounded-xl bg-bg-soft flex items-center justify-center transition-transform duration-300", 
            isOpen && "rotate-180"
          )}>
            <ChevronDown size={20} strokeWidth={2} className="text-text-disabled" />
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="p-3 bg-bg-soft/20">
              {isAllPending ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-amber-50 text-amber-700 text-[10px] font-bold border border-amber-200 mb-3">
                  <AlertCircle size={20} strokeWidth={2} />
                  <span>{t('rewards_not_occurred')}</span>
                </div>
              ) : null}
              
              <div className="grid grid-cols-2 gap-2">
                {tickets.map(ticket => {
                  const isWinner = ticket.status === 'winner';
                  const isConfirmed = ticket.status === 'confirmed';
                  
                  return (
                    <div 
                      key={ticket.id}
                      onClick={() => navigate(`/app/rewards/${ticket.id}`)}
                      className={cn(
                        "relative flex items-center justify-between p-3 rounded-xl border text-[11px] cursor-pointer transition-all active:scale-95",
                        isWinner 
                          ? "bg-reward-soft border-reward-primary/40 text-reward-primary font-black shadow-md shadow-reward-primary/5" 
                          : isConfirmed
                            ? "bg-white border-border-subtle text-text-primary hover:border-customer-primary/40 shadow-sm"
                            : "bg-white/50 border-border-subtle text-text-disabled opacity-80"
                      )}
                    >
                      <div className="flex items-center gap-2 overflow-hidden">
                        <Ticket size={20} strokeWidth={2} className={cn("shrink-0", isWinner ? "text-reward-primary" : "text-text-disabled")} />
                        <span className="truncate tracking-tighter font-mono font-bold uppercase text-[12px]">{ticket.ticketCode}</span>
                      </div>
                      <ChevronRight size={20} strokeWidth={2} className={isWinner ? "text-reward-primary/50" : "text-text-disabled/50"} />

                      {isWinner && (
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
