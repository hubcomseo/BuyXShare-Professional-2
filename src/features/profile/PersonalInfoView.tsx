import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Camera,
  Check,
  ShieldCheck
} from 'lucide-react';
import { motion } from 'motion/react';
import { Text, Heading, ScreenTitle, SectionTitle, BodyText, LabelText, CaptionText } from '../../components/ui/Typography';
import { MobileTopBar, HeaderActionButton } from '../../components/header';
import { Button, SettingsItem } from '../../components/ui';
import { useStore } from '../../store';
import { cn } from '../../lib/utils';

export const PersonalInfoView = () => {
  const navigate = useNavigate();
  const { user } = useStore();
  const [isEditing, setIsEditing] = useState(false);

  const infoFields = [
    { label: 'HỌ VÀ TÊN', value: user?.name, icon: User },
    { label: 'EMAIL', value: user?.email, icon: Mail },
    { label: 'SỐ ĐIỆN THOẠI', value: user?.phone, icon: Phone },
    { label: 'NGÀY SINH', value: '12/08/1995', icon: Calendar },
  ];

  return (
    <div className="min-h-screen bg-bg-base">
      <MobileTopBar 
        title="TÀI KHOẢN" 
        onBack={() => navigate(-1)}
        rightSlot={
          <HeaderActionButton 
            icon={isEditing ? <Check size={20} className="text-primary" /> : <Text weight={800} className="text-[13px] tracking-widest text-primary italic">SỬA</Text>} 
            onClick={() => setIsEditing(!isEditing)} 
          />
        }
      />

      <div className="pb-32">
        {/* Avatar Section */}
        <div className="flex flex-col items-center gap-6 p-8 relative">
           <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
           <div className="relative z-10">
              <div className="w-36 h-36 rounded-[2.5rem] overflow-hidden border-4 border-white shadow-2xl ring-1 ring-primary/10">
                 <img 
                   src={user?.avatar || "/images/10.jpg"}
                   className="w-full h-full object-cover"
                   alt="Profile"
                 />
                 <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                    <Camera size={24} className="text-white" />
                 </div>
              </div>
              <div className="absolute -bottom-2 -right-2 w-11 h-11 bg-primary rounded-2xl flex items-center justify-center border-4 border-bg-base text-white shadow-xl">
                 <ShieldCheck size={22} />
              </div>
           </div>
           <div className="text-center space-y-1 z-10">
              <SectionTitle size="lg" className="font-black tracking-tight">{user?.name}</SectionTitle>
              <CaptionText className="font-mono tracking-widest opacity-60">ID: {user?.id?.substring(0, 8)}</CaptionText>
           </div>
        </div>

        {/* Info Grid */}
        <div className="px-5 space-y-4">
           {infoFields.map((item, idx) => (
             <SettingsItem 
               key={idx}
               label={item.label}
               value={item.value}
               icon={item.icon}
               editable={isEditing}
               onChange={(val) => {
                 console.log(`Update ${item.label} to ${val}`);
               }}
             />
           ))}
        </div>

        {isEditing && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-[96px] left-0 right-0 p-5 z-40"
          >
             <Button fullWidth size="lg" variant="primary" className="shadow-2xl shadow-primary/20">
                LƯU THAY ĐỔI
             </Button>
          </motion.div>
        )}
      </div>
    </div>
  );
};
