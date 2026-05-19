import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Ticket, History, Gift, Search, ChevronRight, ShieldCheck, ShoppingBag, Sparkles, AlertCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { LabelText, MetricText, SectionTitle, CaptionText } from '../../components/ui/Typography';
import { MobileLargeHeader } from '../../components/header';
import { useStore } from '../../store';
import { useNavigate } from 'react-router-dom';
import { rewardService } from '../../services/reward.service';
import { IconButton, Button, Badge, Input } from '../../components/ui';
import { motion, AnimatePresence } from 'motion/react';
import { JackpotWinnerCard, OrderTicketGroup } from '../../components/reward';
import { useAppMode } from '../../hooks/useAppMode';
import { EmptyState } from '../../components/feedback';
import { cn } from '../../lib/utils';
import { MetricCard } from '../../components/ui/MetricCard';
import { RewardTicket } from '../../types/reward';
import { PageContainer, Section } from '../../components/layout';

import { useTranslation } from '../../lib/i18n';

export const CustomerRewardsView = () => {
  const { user } = useStore();
  const { mode: appMode } = useAppMode();
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  
  const { data: rewards = [] } = useQuery({ 
    queryKey: ['rewards', user?.id], 
    queryFn: () => rewardService.getRewards(user?.id || '') 
  });

  const winningTickets = rewards.filter(t => t.status === 'winner');
  const hasWinners = winningTickets.length > 0;

  // Group tickets by Order ID to handle large quantities efficiently
  const groupedTickets = useMemo(() => {
    const groups: Record<string, RewardTicket[]> = {};
    rewards.forEach(ticket => {
      const oid = ticket.orderId || 'unknown';
      if (!groups[oid]) groups[oid] = [];
      groups[oid].push(ticket);
    });
    // Sort by order that has winning tickets first, then by total tickets
    return Object.entries(groups).map(([orderId, tickets]) => ({
      orderId,
      tickets,
      hasWinner: tickets.some(t => t.status === 'winner'),
      count: tickets.length
    })).sort((a, b) => {
      if (a.hasWinner && !b.hasWinner) return -1;
      if (!a.hasWinner && b.hasWinner) return 1;
      return b.count - a.count;
    });
  }, [rewards]);

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-6 pt-0 pb-20"
    >
      <MobileLargeHeader 
        title={t('nav_perks')}
        showModeBadge={false}
      />

      <div className="space-y-6">
        {/* Compact Search Row */}
        <div className="bg-white rounded-3xl p-2 border border-border-subtle shadow-sm flex items-center gap-2">
           <div className="w-10 h-10 rounded-2xl bg-customer-soft flex items-center justify-center text-customer-primary shrink-0">
             <Search size={18} strokeWidth={2.5} />
           </div>
           
           <form 
             className="relative flex-1"
             onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem('search') as HTMLInputElement;
                const query = input.value;
                if (query) navigate(`/p/track/${encodeURIComponent(query)}`);
             }}
           >
              <Input 
                 name="search"
                 type="text"
                 placeholder={t('rewards_order_search_placeholder')}
                 className="h-10 text-xs font-medium border-none shadow-none focus:ring-0 bg-transparent px-1"
              />
           </form>
           <IconButton 
              type="submit"
              icon={<ChevronRight size={18} strokeWidth={2.5} />}
              variant="soft-customer"
              size="sm"
              className="h-9 w-9 rounded-2xl"
              label="Track"
           />
        </div>

        {/* Compact Metrics Row */}
        <div className="grid grid-cols-2 gap-3">
           <MetricCard 
              label={t('rewards_jackpot_draw')}
              value="42"
              subValue={t('rewards_next_draw')}
              icon={Ticket}
              className="rounded-3xl border-border-subtle/50"
              iconClassName="bg-reward-soft text-reward-primary"
           />
           <MetricCard 
              label={t('rewards_just_issued')}
              value="7.2K"
              subValue={t('profile_rewards')}
              icon={Sparkles}
              className="rounded-3xl border-border-subtle/50"
           />
        </div>

        {/* Compact Winner Notification */}
        {hasWinners && (
           <div className="active:scale-[0.98] transition-transform">
              <JackpotWinnerCard 
                id={winningTickets[0].id} 
                ticketCode={winningTickets[0].ticketCode} 
              />
           </div>
        )}

        {/* Grouped Tickets Section */}
        <Section 
          title={t('rewards_current_cycle')}
          description={t('rewards_active_entries')}
          icon={Gift}
          withBar
          action={{ 
            label: t('rewards_rules'), 
            onClick: () => navigate('/app/rewards/rules') 
          }}
          className="pt-2"
        >
           <div className="space-y-3 mt-4">
              {groupedTickets.map((group, index) => (
                 <OrderTicketGroup 
                   key={group.orderId}
                   orderId={group.orderId}
                   tickets={group.tickets}
                   defaultOpen={index === 0 || group.hasWinner} 
                 />
              ))}

              {groupedTickets.length === 0 && (
                 <EmptyState 
                   icon={Gift}
                   title={t('rewards_empty_title')}
                   description={t('rewards_empty_desc')}
                   actionLabel={t('rewards_explore')}
                   onAction={() => navigate('/app')}
                 />
               )}
           </div>
        </Section>
      </div>
    </PageContainer>
  );
};

