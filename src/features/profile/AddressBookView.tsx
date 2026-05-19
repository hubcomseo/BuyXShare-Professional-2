import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  MapPin, 
  Plus, 
  Trash2, 
  Edit3, 
  Star,
  Map,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Text, Heading, CaptionText, BodyText } from '../../components/ui/Typography';
import { MobileTopBar, HeaderActionButton } from '../../components/header';
import { Button, IconButton, Input, Textarea, Switch } from '../../components/ui';
import { useTranslation } from '../../lib/i18n';
import { useToast } from '../../components/toast';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';
import { Badge } from '../../components/ui/Badge';
import { PageContainer } from '../../components/layout';

export const AddressBookView = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const { user } = useStore();
  const { showToast } = useToast();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    recipientName: '',
    phone: '',
    fullAddress: '',
    isDefault: false
  });

  const handleSaveAddress = () => {
    // Add real save logic here if needed
    setShowAddForm(false);
    showToast({
      title: t('checkout_success_title'),
      variant: 'success'
    });
  };
  
  return (
    <PageContainer variant="mobile" withHeaderOffset withBottomTabs={false} className="bg-bg-base flex flex-col h-screen">
      <MobileTopBar 
        title={t('profile_addresses')} 
        showBack={true}
        onBack={() => navigate(-1)}
        rightSlot={<HeaderActionButton icon={<Plus size={20} className="text-primary" />} label="Action" onClick={() => setShowAddForm(true)} />}
      />

      <div className="flex-1 overflow-y-auto px-4 pt-4 pb-24 space-y-5">
        <div className="flex items-center gap-3 bg-surface border border-border-subtle rounded-3xl p-4 shadow-sm relative overflow-hidden group">
           <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
           <div className="w-10 h-10 rounded-2xl bg-primary/10 border border-primary/20 text-primary flex items-center justify-center shrink-0 relative z-10 shadow-sm">
              <MapPin size={22} strokeWidth={2.5} />
           </div>
           <div className="relative z-10 space-y-0">
              <Text variant="label" weight={800} className="tracking-[0.1em] uppercase text-primary italic leading-none">{t('checkout_step_1')}</Text>
              <Heading variant="h3" className="font-black mb-0 tracking-tight italic uppercase">{t('profile_addresses')}</Heading>
              <CaptionText className="font-medium opacity-50 italic">Max 5 saved locations</CaptionText>
           </div>
        </div>

        <div className="space-y-4">
           {user?.addresses?.map((addr, idx) => (
             <motion.div 
               key={addr.id}
               initial={{ opacity: 0, y: 15 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.05 }}
               className={cn(
                 "bg-surface rounded-3xl p-4 border relative overflow-hidden group transition-all duration-300 flex flex-col gap-3",
                 addr.isDefault ? "border-primary/40 shadow-lg bg-gradient-to-br from-primary/[0.02] to-transparent ring-1 ring-primary/5" : "border-border-subtle shadow-sm hover:border-primary/20"
               )}
             >
                {addr.isDefault && (
                  <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-[30px] -mr-12 -mt-12 pointer-events-none opacity-40" />
                )}
                
                <div className="flex justify-between items-start relative z-10">
                   <div className="flex gap-3 items-center">
                      <div className={cn(
                        "w-9 h-9 rounded-xl flex items-center justify-center transition-all border",
                        addr.isDefault ? "text-primary border-primary/20 bg-primary/5 shadow-inner" : "text-text-disabled border-border-subtle bg-bg-soft"
                      )}>
                         <Map size={16} strokeWidth={addr.isDefault ? 2.5 : 2} />
                      </div>
                      <div className="space-y-0 min-w-0">
                         <div className="flex items-center gap-2">
                           <Text weight={800} className="text-text-primary tracking-tight truncate">{addr.recipientName}</Text>
                           {addr.isDefault && <Badge variant="primary" size="xxs" className="font-black italic tracking-widest uppercase rounded">DEFAULT</Badge>}
                         </div>
                         <Text variant="body-sm" weight={700} className="text-text-disabled font-mono tracking-widest leading-none">{addr.phone}</Text>
                      </div>
                   </div>
                </div>

                <div className="relative z-10 flex gap-2.5 items-start bg-bg-soft/40 p-3 rounded-2xl border border-border-subtle/40 shadow-inner">
                   <div className="pt-0.5 flex-shrink-0">
                     <Navigation size={12} className={addr.isDefault ? "text-primary" : "text-text-disabled"} strokeWidth={3} />
                   </div>
                   <BodyText size="sm" color="medium" className="leading-snug font-semibold italic">
                     {addr.fullAddress}
                   </BodyText>
                </div>

                <div className="relative z-10 flex justify-end gap-2">
                   <Button 
                    variant="ghost" 
                    size="sm" 
                    leftIcon={<Edit3 size={13} strokeWidth={3} />}
                    className="h-9 px-3.5 bg-white border border-border-subtle hover:bg-bg-soft text-text-primary italic rounded-xl shadow-sm"
                    onClick={() => {/* Edit logic */}}
                   >
                      {t('address_edit')}
                   </Button>
                   {!addr.isDefault && (
                     <IconButton 
                      variant="ghost" 
                      size="md" 
                      icon={<Trash2 size={14} strokeWidth={3} />}
                      className="h-9 w-9 bg-white border border-border-subtle hover:bg-error/5 hover:border-error/20 hover:text-error text-text-disabled rounded-xl transition-all shadow-sm"
                      label="Delete"
                      onClick={() => {/* Delete logic */}}
                     />
                   )}
                </div>
             </motion.div>
           ))}
        </div>

        <button 
          onClick={() => setShowAddForm(true)}
          className="w-full h-16 rounded-3xl border-2 border-dashed border-border-subtle hover:border-primary/40 bg-surface/50 hover:bg-bg-soft flex items-center justify-center gap-3 transition-all group"
        >
           <div className="w-8 h-8 rounded-lg bg-bg-soft group-hover:bg-primary/10 text-text-disabled group-hover:text-primary flex items-center justify-center transition-colors">
              <Plus size={20} />
           </div>
           <span className="font-bold tracking-[0.1em] text-text-disabled group-hover:text-primary italic transition-colors uppercase">{t('checkout_add_address')}</span>
        </button>

        <div className="pt-6 pb-8">
           <Button 
             fullWidth 
             size="lg" 
             variant="primary"
             className="shadow-xl shadow-primary/20 italic tracking-widest h-12 rounded-2xl"
             onClick={() => navigate(-1)}
           >
             {language === 'vi' ? 'HOÀN TẤT THAY ĐỔI' : 'FINISH CHANGES'}
           </Button>
        </div>
      </div>

      {/* Add Address Sheet */}
      <AnimatePresence>
        {showAddForm && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm"
               onClick={() => setShowAddForm(false)}
             />
             <motion.div 
               initial={{ y: "100%" }}
               animate={{ y: 0 }}
               exit={{ y: "100%" }}
               transition={{ type: "spring", damping: 30, stiffness: 300 }}
               className="relative z-10 w-full max-w-lg bg-bg-base rounded-t-[3rem] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
             >
                <div className="w-full flex justify-center pt-4 pb-2">
                   <div className="w-12 h-1.5 bg-border-subtle rounded-full" />
                </div>

                <div className="px-8 py-4 flex items-center justify-between">
                   <div className="space-y-0.5">
                      <Text variant="label" weight={800} className="tracking-[0.2em] uppercase text-primary italic leading-none">{t('checkout_address')}</Text>
                      <Heading variant="h3" className="font-black italic uppercase tracking-tighter leading-none">{t('checkout_add_address')}</Heading>
                   </div>
                   <IconButton 
                     icon={<Plus size={18} className="rotate-45" />} 
                     label="Close" 
                     onClick={() => setShowAddForm(false)} 
                     variant="ghost" 
                     className="bg-bg-soft rounded-xl hover:bg-border-subtle h-9 w-9" 
                   />
                </div>

                <div className="p-6 md:p-8 pb-8 overflow-y-auto space-y-6 flex-1">
                   <div className="space-y-5">
                     <Input 
                       label={t('checkout_full_name')}
                       placeholder={t('checkout_full_name_placeholder')}
                       value={newAddress.recipientName}
                       onChange={(e) => setNewAddress({...newAddress, recipientName: e.target.value})}
                       className="rounded-2xl"
                     />
                     <Input 
                       label={t('checkout_phone')}
                       type="tel" 
                       placeholder={t('checkout_phone_placeholder')}
                       value={newAddress.phone}
                       onChange={(e) => setNewAddress({...newAddress, phone: e.target.value})}
                       className="rounded-2xl"
                     />
                   </div>

                   <Textarea 
                     label={t('checkout_address')}
                     rows={3}
                     placeholder={t('checkout_address_placeholder')}
                     value={newAddress.fullAddress}
                     onChange={(e) => setNewAddress({...newAddress, fullAddress: e.target.value})}
                     className="rounded-[1.5rem]"
                   />
                   
                   <div
                     onClick={() => setNewAddress({...newAddress, isDefault: !newAddress.isDefault})}
                     className="flex items-center justify-between p-4 px-5 rounded-2xl border border-border-subtle bg-white cursor-pointer hover:border-primary/30 transition-all group shadow-sm"
                   >
                      <div className="flex gap-4 items-center">
                         <div className="w-9 h-9 rounded-xl bg-bg-soft flex items-center justify-center text-text-disabled group-hover:text-primary transition-colors">
                            <Star size={18} strokeWidth={2.5} />
                         </div>
                         <div className="space-y-0.5">
                            <Text weight={800} className="text-xs tracking-tight text-text-primary uppercase italic leading-none">{t('address_set_default')}</Text>
                            <CaptionText weight={500} className="italic leading-none opacity-60">{t('address_primary_desc')}</CaptionText>
                         </div>
                      </div>
                      <Switch 
                        checked={newAddress.isDefault} 
                        onChange={(checked) => setNewAddress({...newAddress, isDefault: checked})} 
                      />
                   </div>

                   <div className="grid grid-cols-2 gap-3 pt-2">
                      <Button variant="outline" size="lg" className="rounded-2xl h-12 italic tracking-widest" onClick={() => setShowAddForm(false)}>{t('cancel')}</Button>
                      <Button variant="primary" size="lg" className="rounded-2xl h-12 italic tracking-widest shadow-lg shadow-primary/10" onClick={handleSaveAddress}>{t('checkout_save_address')}</Button>
                   </div>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageContainer>
  );
};
