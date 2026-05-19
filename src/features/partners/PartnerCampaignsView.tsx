import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Megaphone, 
  Zap, 
  TrendingUp, 
  Search, 
  Filter,
  ArrowUpRight,
  Target,
  Award,
  Clock,
  Sparkles,
  Lock
} from 'lucide-react';
import { motion } from 'motion/react';
import { Text, Heading, SectionTitle, BodyText, CaptionText, LabelText, PriceText } from '../../components/ui/Typography';
import { MobileLargeHeader } from '../../components/header';
import { ProductImage } from '../../components/product/ProductImage';
import { Badge } from '../../components/ui';
import { Button, IconButton } from '../../components/ui';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';
import { PageContainer } from '../../components/layout';
import { useScroll } from '../../hooks/useScroll';

import { useTranslation } from '../../lib/i18n';

export const PartnerCampaignsView = () => {
  const navigate = useNavigate();
  const { user } = useStore();
  const { t, language } = useTranslation();
  const isScrolled = useScroll(20);

  const [activeTag, setActiveTag] = React.useState('all');

  const campaignTags = [
    { id: 'all', label_vi: 'Tất cả', label_en: 'All' },
    { id: 'high', label_vi: 'Hoa hồng cao', label_en: 'High Comm' },
    { id: 'trending', label_vi: 'Thịnh hành', label_en: 'Trending' },
    { id: 'new', label_vi: 'Mới nhất', label_en: 'New Arrivals' },
  ];

  const campaigns = [
    {
      id: 'c1',
      title_en: 'Summer Tech Splash',
      title_vi: 'Công Nghệ Hè Rực Rỡ',
      brand: 'Samsung Vina',
      commission_en: 'Up to 18%',
      commission_vi: 'Lên đến 18%',
      status: 'active',
      participants: '1.2k+',
      reward_en: 'Win Galaxy S24 Ultra',
      reward_vi: 'Trúng Galaxy S24 Ultra',
      endsIn_en: '14 days left',
      endsIn_vi: 'Còn 14 ngày',
      image: '/images/3.jpg',
      color: 'bg-primary'
    },
    {
      id: 'c2',
      title_en: 'Beauty Rewards 2024',
      title_vi: 'Đặc Quyền Làm Đẹp 2024',
      brand: 'Estée Lauder',
      commission_en: 'Bonus 25%',
      commission_vi: 'Thưởng 25%',
      status: 'active',
      participants: '856',
      reward_en: 'Voucher 2.000.000₫',
      reward_vi: 'Voucher 2.000.000₫',
      endsIn_en: '5 days left',
      endsIn_vi: 'Còn 5 ngày',
      image: '/images/4.jpg',
      color: 'bg-rose-500'
    },
    {
      id: 'c3',
      title_en: 'Luxury Home Elite',
      title_vi: 'Nội Thất Sang Trọng',
      brand: 'Decox Design',
      commission_en: 'Comm 15%',
      commission_vi: 'Hoa hồng 15%',
      status: 'locked',
      participants: '45',
      reward_en: 'Interior 50.000.000₫',
      reward_vi: 'Nội thất 50.000.000₫',
      endsIn_en: '30 days left',
      endsIn_vi: 'Còn 30 ngày',
      image: '/images/5.jpg',
      color: 'bg-amber-600'
    }
  ];

  return (
    <PageContainer
      variant="mobile"
      headerVariant="large"
      withHeaderOffset
      withBottomTabs
      className="space-y-4 md:space-y-8 mt-4"
    >
      <MobileLargeHeader 
        title={t('partner_campaigns')} 
        isScrolled={isScrolled}
        mode="partner"
        rightSlot={
          <div className="flex gap-2">
            <IconButton icon={<Filter size={20} />} variant="ghost" label="Filter" />
            <IconButton icon={<Search size={20} />} variant="ghost" label="Search" />
          </div>
        }
      />

      <div className="flex gap-2.5 overflow-x-auto pb-2 md:pb-4 scrollbar-hide -mx-4 px-4 snap-x relative z-10">
          {campaignTags.map((tag) => (
            <div 
              key={tag.id}
              onClick={() => setActiveTag(tag.id)}
              className={cn(
                "px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.1em] whitespace-nowrap snap-center transition-all cursor-pointer border italic",
                activeTag === tag.id 
                  ? "bg-partner-primary text-white border-partner-primary shadow-lg shadow-partner-primary/20" 
                  : "bg-surface text-text-muted border-border-subtle hover:border-partner-primary/30"
              )}
            >
              {language === 'vi' ? tag.label_vi : tag.label_en}
            </div>
          ))}
        </div>

        {/* Featured Campaign Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative group cursor-pointer px-1"
        >
           <div className="relative rounded-[2.5rem] border-2 border-border-subtle/50 overflow-hidden h-[260px] shadow-2xl flex flex-col justify-end">
              <ProductImage 
                src="/images/6.jpg" 
                alt="Featured Campaign" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              
              <div className="absolute top-6 left-6 z-10">
                 <LabelText uppercase weight={900} className="bg-black/60 backdrop-blur-xl border border-white/20 px-3 py-1.5 rounded-lg text-white tracking-[0.15em] italic flex items-center gap-1.5 shadow-lg">
                    <Zap size={12} className="text-amber-400 fill-amber-400" />
                    {t('partner_campaigns_exclusive')}
                 </LabelText>
              </div>

               <div className="absolute bottom-0 left-0 p-4 md:p-6 w-full z-10">
                 <div className="flex items-end justify-between gap-4">
                    <div className="space-y-2">
                       <Badge variant="partner" size="md" className="shadow-2xl mb-1 uppercase tracking-[0.15em] font-black italic py-1.5 px-4 ring-2 ring-white/10 bg-partner-primary/90 text-white">
                         <Sparkles size={12} className="mr-2" />
                         {language === 'vi' ? 'Siêu hoa hồng 25%' : 'Flash Comms 25%'}
                       </Badge>
                       <Heading variant="h2" className="text-white leading-[1.1] tracking-tight drop-shadow-2xl font-black uppercase italic">
                         {language === 'vi' ? 'Đại Hội Mua Sắm' : 'Mega Rewards'}
                         <span className="block text-partner-primary-light brightness-125">DexSpace 2024</span>
                       </Heading>
                    </div>
                    
                    <div className="w-12 h-12 rounded-[1.2rem] bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shrink-0 group-hover:bg-partner-primary group-hover:text-white group-hover:scale-110 transition-all shadow-2xl">
                      <ArrowUpRight size={28} />
                    </div>
                 </div>
              </div>
           </div>
        </motion.div>

        {/* Section: Live Campaigns */}
        <div className="space-y-4 md:space-y-6">
           <div className="flex items-center justify-between px-1">
              <SectionTitle size="sm" className="flex items-center gap-2 uppercase font-black italic tracking-tighter text-xl">
                <Target size={22} className="text-partner-primary" />
                {t('partner_campaigns_live')}
              </SectionTitle>
           </div>

           <div className="grid grid-cols-1 gap-4">
              {campaigns.map((camp, idx) => (
                <motion.div 
                  key={camp.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  className="bg-surface rounded-[2rem] border border-border-subtle p-5 relative overflow-hidden group hover:border-partner-primary/40 transition-all shadow-md hover:shadow-partner-primary/5 cursor-pointer active:scale-[0.98]"
                >
                   {camp.status === 'locked' && (
                     <div className="absolute inset-0 bg-bg-base/90 backdrop-blur-xl z-20 flex flex-col items-center justify-center gap-3">
                        <div className="w-14 h-14 rounded-[1.5rem] bg-surface-elevated border-2 border-border-subtle flex items-center justify-center shadow-xl text-partner-primary animate-pulse">
                           <Lock size={28} />
                        </div>
                        <Text weight={900} className="text-text-primary text-[10px] uppercase tracking-[0.15em] italic bg-partner-primary/10 px-3 py-1.5 rounded-lg border border-partner-primary/20">
                          {t('partner_campaigns_requires_rank')} 2
                        </Text>
                     </div>
                   )}

                   <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-[1.5rem] overflow-hidden shrink-0 relative bg-surface-soft border border-border-subtle shadow-lg">
                         <ProductImage 
                           src={camp.image} 
                           alt={language === 'vi' ? camp.title_vi : camp.title_en}
                           className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" 
                         />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-0.5">
                         <div className="space-y-1">
                            <div className="flex items-center gap-1.5 mb-1">
                               <CaptionText weight={900} className="text-partner-primary uppercase tracking-[0.1em] text-[8px] italic">{camp.brand}</CaptionText>
                            </div>
                            <Heading variant="h3" numberOfLines={2} className="leading-[1.1] text-text-primary font-black tracking-tight italic">
                              {language === 'vi' ? camp.title_vi : camp.title_en}
                            </Heading>
                            <PriceText size="md" className="text-text-primary font-black tracking-tighter italic font-mono block mt-1">
                              {language === 'vi' ? camp.commission_vi : camp.commission_en}
                            </PriceText>
                         </div>
                         <div className="flex items-center justify-between mt-2">
                            <div className="flex items-center gap-1 px-2 py-0.5 bg-surface-soft rounded-lg border border-border-subtle/30">
                               <Clock size={10} className="text-text-muted" />
                               <CaptionText weight={800} className="text-[9px] uppercase italic tracking-tighter">{language === 'vi' ? camp.endsIn_vi : camp.endsIn_en}</CaptionText>
                            </div>
                         </div>
                      </div>
                   </div>
                   
                   <div className="mt-4 pt-4 border-t border-dashed border-border-subtle/60 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Award size={14} className="text-warning" />
                        <CaptionText weight={900} className="text-warning uppercase italic tracking-tight text-[10px]">
                          {language === 'vi' ? camp.reward_vi : camp.reward_en}
                        </CaptionText>
                      </div>
                      <div className="w-8 h-8 rounded-lg bg-surface-elevated border border-border-subtle flex items-center justify-center text-text-muted group-hover:bg-partner-primary group-hover:text-white group-hover:border-partner-primary transition-all shadow-sm">
                        <ArrowUpRight size={16} />
                      </div>
                   </div>
                </motion.div>
              ))}
           </div>
        </div>

      </PageContainer>
  );
};

