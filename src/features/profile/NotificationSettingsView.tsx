import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell,
  MessageSquare,
  Gift,
  Zap,
  Smartphone,
  Mail,
  ShieldAlert
} from 'lucide-react';
import { motion } from 'motion/react';
import { Text, Heading, ScreenTitle, SectionTitle, BodyText, LabelText, CaptionText } from '../../components/ui/Typography';
import { MobileTopBar } from '../../components/header';
import { Switch } from '../../components/ui';
import { cn } from '../../lib/utils';
import { PageContainer, Section } from '../../components/layout';

export const NotificationSettingsView = () => {
  const navigate = useNavigate();
  
  const [settings, setSettings] = useState({
    orders: true,
    promotions: true,
    chat: false,
    security: true,
    vibration: true,
    sound: false
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const sections = [
    {
      title: 'Hoạt động & Giao dịch',
      items: [
        { id: 'orders', label: 'Cập nhật đơn hàng', description: 'Trạng thái chuẩn bị, vận chuyển & hoàn tất', icon: Zap },
        { id: 'promotions', label: 'Khuyến mãi & Ưu đãi', description: 'Mã giảm giá, sự kiện đặc biệt từ đối tác', icon: Gift },
        { id: 'chat', label: 'Tin nhắn hỗ trợ', description: 'Thông báo từ trung tâm chăm sóc khách hàng', icon: MessageSquare },
      ]
    },
    {
      title: 'Hệ thống',
      items: [
        { id: 'security', label: 'Cảnh báo bảo mật', description: 'Đăng nhập lạ, thay đổi mật khẩu đột xuất', icon: ShieldAlert },
        { id: 'vibration', label: 'Rung phản hồi', description: 'Phản hồi xúc giác khi có thông báo mới', icon: Smartphone },
        { id: 'sound', label: 'Âm thanh thông báo', description: 'Phát âm thanh riêng biệt của DexSpace', icon: Bell },
      ]
    }
  ];

  return (
    <PageContainer variant="mobile" withHeaderOffset withBottomTabs className="bg-bg-base min-h-screen">
      <MobileTopBar 
        title="THÔNG BÁO" 
        onBack={() => navigate(-1)}
      />

      <div className="px-5 pb-24">
        {sections.map((section, sIdx) => (
          <Section 
            key={sIdx} 
            title={section.title} 
            className="mt-8 px-0"
            headerClassName="px-1 mb-4"
          >
             <div className="space-y-4">
                {section.items.map((item) => (
                  <div 
                    key={item.id}
                    onClick={() => toggle(item.id as any)}
                    className="flex justify-between items-center p-5 bg-surface border border-border-subtle rounded-3xl shadow-sm hover:border-primary/20 transition-all cursor-pointer group"
                  >
                     <div className="flex gap-4 items-center flex-1 pr-4">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-inner border border-border-subtle/50",
                          settings[item.id as keyof typeof settings] ? "bg-primary/10 text-primary" : "bg-bg-soft text-text-disabled"
                        )}>
                           <item.icon size={22} />
                        </div>
                        <div className="space-y-0.5">
                           <Text weight={700} className="text-[15px] text-text-primary tracking-tight">{item.label}</Text>
                           <CaptionText className="text-[11px] leading-tight opacity-70 italic">{item.description}</CaptionText>
                        </div>
                     </div>

                     <Switch 
                        checked={settings[item.id as keyof typeof settings]} 
                        onChange={() => toggle(item.id as any)} 
                     />
                  </div>
                ))}
             </div>
          </Section>
        ))}

        <div className="mt-12 bg-surface-elevated/50 p-6 rounded-[2.5rem] border border-dashed border-border-subtle flex flex-col items-center gap-4 text-center">
           <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center text-primary/40">
              <ShieldAlert size={32} strokeWidth={1.5} />
           </div>
           <div className="space-y-1">
             <SectionTitle size="sm" className="mb-0">Tối ưu trải nghiệm</SectionTitle>
             <BodyText size="sm" color="medium" className="opacity-60 italic">
               DexSpace khuyên bạn nên bật tất cả thông báo hệ thống để đảm bảo quyền lợi và bảo mật tài khoản.
             </BodyText>
           </div>
        </div>
      </div>
    </PageContainer>
  );
};
