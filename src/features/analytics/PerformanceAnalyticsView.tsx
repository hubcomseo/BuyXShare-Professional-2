import React, { useState } from 'react';
import { 
  TrendingUp, 
  MousePointer2, 
  Filter,
  Download,
  ArrowUpRight,
  ShoppingBag,
  Activity,
  Clock
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { motion } from 'motion/react';
import { Text, Heading, SectionTitle, BodyText, CaptionText, LabelText, MetricText, PriceText } from '../../components/ui/Typography';
import { MobileLargeHeader } from '../../components/header';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button, IconButton } from '../../components/ui';
import { formatMoney } from '../../utils/money';
import { PageContainer } from '../../components/layout';
import { useScroll } from '../../hooks/useScroll';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from '../../lib/i18n';
import { cn } from '../../lib/utils';

const data = [
  { name: '01/05', clicks: 400, sales: 24, earned: 1200000 },
  { name: '02/05', clicks: 300, sales: 13, earned: 800000 },
  { name: '03/05', clicks: 200, sales: 98, earned: 4500000 },
  { name: '04/05', clicks: 278, sales: 39, earned: 2100000 },
  { name: '05/05', clicks: 189, sales: 48, earned: 2500000 },
  { name: '06/05', clicks: 239, sales: 38, earned: 1900000 },
  { name: '07/05', clicks: 349, sales: 43, earned: 2300000 },
];

const COLORS = ['#2DD4BF', '#FBBF24', '#F43F5E', '#8B5CF6'];

export const PerformanceAnalyticsView = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const isScrolled = useScroll(20);

  const categoryData = [
    { name: language === 'vi' ? 'Công nghệ' : 'Tech', value: 45, items: language === 'vi' ? '1.2k đơn' : '1.2k orders' },
    { name: language === 'vi' ? 'Làm đẹp' : 'Beauty', value: 30, items: language === 'vi' ? '850 đơn' : '850 orders' },
    { name: language === 'vi' ? 'Nhà cửa' : 'Home', value: 15, items: language === 'vi' ? '420 đơn' : '420 orders' },
    { name: language === 'vi' ? 'Khác' : 'Other', value: 10, items: language === 'vi' ? '210 đơn' : '210 orders' },
  ];

  const ranges = language === 'vi' 
    ? ['Ngày nay', '7 ngày qua', '30 ngày qua', 'Tất cả']
    : ['Today', 'Last 7 days', 'Last 30 days', 'All time'];

  const [activeRange, setActiveRange] = useState(ranges[1]);

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-5 md:space-y-8"
    >
      <MobileLargeHeader 
        title={t('partner_report_title')} 
        isScrolled={isScrolled}
        mode="partner"
        rightSlot={
          <div className="flex gap-2">
             <div className="w-10 h-10 rounded-2xl bg-surface border border-border-subtle flex items-center justify-center text-text-secondary shadow-sm hover:border-partner-primary/30 transition-all cursor-pointer">
                <Download size={20} />
             </div>
          </div>
        }
      />

      <div className="space-y-5 md:space-y-8">
        {/* Date Range Selector */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 snap-x relative z-10">
           {ranges.map((range) => (
             <div 
               key={range} 
               onClick={() => setActiveRange(range)}
               className={cn(
                 "px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-[0.15em] whitespace-nowrap snap-center transition-all cursor-pointer shadow-sm border italic",
                 activeRange === range 
                   ? "bg-partner-primary text-white border-partner-primary shadow-lg shadow-partner-primary/20 scale-105" 
                   : "bg-surface text-text-muted border-border-subtle hover:border-partner-primary/30"
               )}
             >
               {range}
             </div>
           ))}
        </div>

        {/* Primary Revenue Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface rounded-3xl border border-border-subtle shadow-xl p-4 space-y-4 relative overflow-hidden group"
        >
           <div className="absolute top-0 right-0 w-64 h-64 bg-partner-primary/5 rounded-full blur-[100px] -mr-32 -mt-32 pointer-events-none group-hover:bg-partner-primary/10 transition-colors duration-1000"></div>
           
           <div className="flex justify-between items-start relative z-10">
              <div className="space-y-0.5">
                 <LabelText uppercase weight={800} className="text-text-muted/60 tracking-wider italic">{t('partner_total_earnings')}</LabelText>
                 <MetricText size="md" className="text-text-primary tracking-tighter leading-none italic font-mono">15.240.000₫</MetricText>
              </div>
              <div className="flex items-center gap-1.5 px-2 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20 shadow-sm backdrop-blur-md shrink-0">
                 <TrendingUp size={10} className="text-emerald-500" />
                 <CaptionText weight={800} className="text-emerald-500 italic uppercase tracking-tighter">+24.8%</CaptionText>
              </div>
           </div>

           <div className="h-[240px] w-full mt-4 -ml-4 relative z-10">
              <ResponsiveContainer width="100%" height="100%">
                 <AreaChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorEarned" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#2DD4BF" stopOpacity={0.6}/>
                        <stop offset="95%" stopColor="#2DD4BF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.02)" vertical={false} />
                    <XAxis 
                      dataKey="name" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{ fill: '#64748b', fontSize: 10.5, fontWeight: 700 }}
                      dy={10}
                    />
                    <YAxis hide />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(15, 23, 42, 0.95)', 
                        border: '1px solid rgba(45, 212, 191, 0.2)', 
                        borderRadius: '20px', 
                        boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.5)',
                        backdropFilter: 'blur(10px)'
                      }}
                      itemStyle={{ color: '#2DD4BF', fontSize: '12px', fontWeight: 700, textTransform: 'uppercase' }}
                      labelStyle={{ color: '#64748b', marginBottom: '6px', fontSize: '10.5px', fontWeight: 700, letterSpacing: '0.1em' }}
                      cursor={{ stroke: '#2DD4BF', strokeWidth: 1, strokeDasharray: '4 4' }}
                      formatter={(value: number) => [`${formatMoney(value)}`, t('partner_earnings')]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="earned" 
                      stroke="#2DD4BF" 
                      strokeWidth={4}
                      fillOpacity={1} 
                      fill="url(#colorEarned)" 
                      animationDuration={1500}
                    />
                 </AreaChart>
              </ResponsiveContainer>
           </div>
           
           <div className="grid grid-cols-2 gap-4 pt-6 border-t-2 border-dashed border-border-subtle/50 relative z-10">
              <div className="space-y-1">
                <LabelText weight={700} className="text-text-muted/50 uppercase tracking-widest italic">{t('partner_avg_daily')}</LabelText>
                <MetricText size="sm" className="text-text-primary italic font-mono">{formatMoney(2177000)}</MetricText>
              </div>
              <div className="space-y-1 pl-6 border-l-2 border-border-subtle/50">
                <LabelText weight={700} className="text-text-muted/50 uppercase tracking-widest italic">{language === 'vi' ? 'Tham gia' : 'Joined Campaigns'}</LabelText>
                <MetricText size="sm" className="text-partner-primary italic font-mono">24</MetricText>
              </div>
           </div>
        </motion.div>

        {/* Bento Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
           {[
             { label: t('partner_clicks_count'), value: '4.2k', icon: MousePointer2, color: 'text-info', bg: 'bg-info/10' },
             { label: t('partner_conversions_rate'), value: '12.4%', icon: Activity, color: 'text-warning', bg: 'bg-warning/10' },
             { label: t('partner_orders_count'), value: '542', icon: ShoppingBag, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
             { label: language === 'vi' ? 'Đang xử lý' : 'Pending', value: '1.2M', icon: Clock, color: 'text-partner-primary', bg: 'bg-partner-primary/10' },
           ].map((stat, i) => (
             <Card 
               key={i}
               className="p-3.5 bg-surface border border-border-subtle rounded-3xl space-y-2.5 group hover:border-partner-primary/40 transition-all shadow-md hover:shadow-partner-primary/5 active:scale-95"
             >
                <div className={`w-9 h-9 ${stat.bg} rounded-xl flex items-center justify-center ${stat.color} group-hover:scale-105 transition-transform shadow-inner`}>
                   <stat.icon size={18} />
                </div>
                <div className="space-y-0">
                   <LabelText weight={800} className="text-text-muted/50 tracking-wider italic leading-tight">{stat.label}</LabelText>
                   <MetricText size="xs" className="text-text-primary tracking-tighter italic font-mono leading-none">{stat.value}</MetricText>
                </div>
             </Card>
           ))}
        </div>

        {/* Categories Analysis - Minimal Information-Dense Grid Layout */}
        <div className="bg-surface rounded-3xl border border-border-subtle p-4 space-y-4 shadow-xl relative overflow-hidden group">
           {/* Background decorative element */}
           <div className="absolute top-0 right-0 w-32 h-32 bg-partner-primary/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none transition-all duration-1000 group-hover:bg-partner-primary/10"></div>
           
           <div className="flex items-center justify-between z-10 relative">
              <div className="flex items-center gap-2">
                 <div className="w-7 h-7 rounded-lg bg-partner-primary/10 flex items-center justify-center text-partner-primary shadow-sm border border-partner-primary/20">
                    <Filter size={14} strokeWidth={2.5} />
                 </div>
                 <SectionTitle variant="h3" className="m-0 uppercase font-black italic tracking-tighter text-sm">
                    {t('partner_revenue_share')}
                 </SectionTitle>
              </div>
              <Badge variant="primary" size="sm" className="font-bold italic uppercase tracking-wider px-1.5 h-4">
                 LIVE
              </Badge>
           </div>

           {/* 1. Horizontal Segmented Summary Bar - Very Minimal & Visual */}
           <div className="space-y-2 z-10 relative">
              <div className="h-3 w-full flex rounded-full overflow-hidden shadow-inner bg-surface-soft/50 ring-1 ring-border-subtle/20">
                 {categoryData.map((cat, i) => (
                    <motion.div 
                      key={`seg-${cat.name}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${cat.value}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      style={{ backgroundColor: COLORS[i % COLORS.length] }}
                      className="h-full border-r border-white/10 last:border-0"
                    />
                 ))}
              </div>
              <div className="flex justify-between px-1">
                 <CaptionText weight={500} className="uppercase font-bold tracking-widest opacity-40">0%</CaptionText>
                 <CaptionText weight={500} className="uppercase font-bold tracking-widest opacity-40">100% DISTRIBUTED</CaptionText>
              </div>
           </div>

           {/* 2. Compact Grid Legend - Dense Information */}
           <div className="grid grid-cols-2 gap-2 z-10 relative">
              {categoryData.map((cat, i) => (
                <motion.div 
                  key={cat.name}
                  whileHover={{ y: -2, scale: 1.02 }}
                  className="p-2.5 rounded-2xl bg-surface-soft/40 border border-border-subtle/30 shadow-sm hover:shadow-md hover:border-partner-primary/20 hover:bg-surface-elevated transition-all cursor-pointer group/item flex flex-col gap-1.5"
                >
                   <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                         <div className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
                         <div className="font-extrabold text-text-primary tracking-tight uppercase italic leading-none truncate">{cat.name}</div>
                      </div>
                      <MetricText size="xs" className="italic font-mono font-black" style={{ color: COLORS[i % COLORS.length] }}>{cat.value}%</MetricText>
                   </div>
                   
                   {/* Micro Progress Line */}
                   <div className="w-full h-1 bg-border-subtle/30 rounded-full overflow-hidden">
                      <div 
                        className="h-full rounded-full" 
                        style={{ width: `${cat.value}%`, backgroundColor: COLORS[i % COLORS.length] }} 
                      />
                   </div>

                   <div className="flex items-center justify-between mt-0.5">
                      <CaptionText weight={700} className="text-text-muted/60 uppercase italic tracking-tighter">{cat.items}</CaptionText>
                      <Text variant="caption" weight={700} className="text-partner-primary/80 italic">VIEW</Text>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

        {/* Footer CTA */}
        <div className="bg-gradient-to-br from-partner-primary/30 via-slate-900 to-partner-strong/30 p-5 rounded-3xl border border-partner-primary/40 shadow-xl flex flex-col items-center text-center space-y-4 relative overflow-hidden group">
           <div className="absolute inset-0 bg-partner-primary/5 group-hover:bg-partner-primary/10 transition-colors duration-700"></div>
           <div className="absolute -top-24 -left-24 w-64 h-64 bg-partner-primary/20 rounded-full blur-[100px] pointer-events-none group-hover:scale-150 transition-transform duration-1000"></div>
           
           <div className="w-12 h-12 bg-gradient-to-br from-partner-primary to-partner-strong rounded-xl flex items-center justify-center text-white shadow-2xl relative z-10 transform -rotate-6 group-hover:rotate-0 transition-all duration-500 ring-4 ring-white/10">
             <TrendingUp size={24} />
           </div>
           
           <div className="space-y-1 relative z-10">
             <Heading variant="h2" className="text-white drop-shadow-2xl font-black italic uppercase">
                {language === 'vi' ? <>Bùng nổ<br/>thu nhập của bạn</> : <>Explode Your<br/>Earnings</>}
             </Heading>
             <BodyText weight={600} color="muted" align="center" size="sm" className="px-4 opacity-80 italic tracking-tight">{t('partner_unlock_desc')}</BodyText>
           </div>
           
           <Button 
             className="relative z-10 rounded-xl px-6 h-11 bg-white text-partner-primary hover:bg-partner-primary hover:text-white hover:scale-105 active:scale-95 transition-all shadow-xl w-full max-w-[220px] border border-white group/btn"
             onClick={() => navigate('/app/partner/campaigns')}
           >
             <LabelText weight={700} className="text-inherit uppercase italic flex items-center gap-2">
                {t('partner_explore_campaigns')}
                <ArrowUpRight size={16} className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
             </LabelText>
           </Button>
        </div>
      </div>
    </PageContainer>
  );
};
