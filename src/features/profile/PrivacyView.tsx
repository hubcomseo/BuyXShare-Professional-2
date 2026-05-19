import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, 
  Lock, 
  EyeOff, 
  FileText, 
  ChevronRight,
  Server,
  KeyRound
} from 'lucide-react';
import { motion } from 'motion/react';
import { Text, Heading, ScreenTitle, SectionTitle, BodyText, LabelText, CaptionText } from '../../components/ui/Typography';
import { MobileTopBar } from '../../components/header';
import { cn } from '../../lib/utils';
import { Button, SettingsItem } from '../../components/ui';
import { PageContainer, Section } from '../../components/layout';

export const PrivacyView = () => {
  const navigate = useNavigate();

  const items = [
    { title: 'Quản lý quyền dữ liệu', icon: EyeOff, description: 'Kiểm soát những gì hệ thống thu thập' },
    { title: 'Chế độ ẩn danh', icon: Lock, description: 'Duyệt app không lưu lịch sử tìm kiếm' },
    { title: 'Điều khoản dịch vụ', icon: FileText, description: 'Cập nhật ngày 15/04/2024' },
    { title: 'Chính sách bảo mật', icon: Shield, description: 'Cách chúng tôi bảo vệ thông tin bạn' },
    { title: 'Xác thực hai lớp', icon: KeyRound, description: 'Tăng cường bảo mật đăng nhập' },
  ];

  return (
    <PageContainer variant="mobile" withHeaderOffset withBottomTabs className="bg-bg-base">
      <MobileTopBar 
        title="QUYỀN RIÊNG TƯ" 
        onBack={() => navigate(-1)}
      />

      <div className="pb-32">
        <div className="flex flex-col items-center gap-6 p-10 relative">
           <div className="absolute inset-0 bg-gradient-to-b from-customer-primary/5 to-transparent pointer-events-none" />
           <div className="w-24 h-24 bg-white rounded-[2rem] shadow-2xl flex items-center justify-center text-customer-primary relative z-10 border border-customer-primary/10">
              <Shield size={48} strokeWidth={1.5} />
           </div>
           <div className="text-center space-y-2 relative z-10">
              <Heading className="font-black italic tracking-tight text-2xl">PHÁO ĐÀI DỮ LIỆU</Heading>
              <BodyText color="medium" size="sm" className="opacity-70 leading-relaxed italic">Dữ liệu của bạn được mã hóa đầu cuối (E2EE) và không bao giờ được chia sẻ cho bên thứ ba.</BodyText>
           </div>
        </div>

        <div className="px-5 space-y-4">
           {items.map((item, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: idx * 0.05 }}
             >
                <SettingsItem 
                  label={item.title}
                  value={item.description}
                  icon={item.icon}
                  onClick={() => console.log('Navigate to:', item.title)}
                />
             </motion.div>
           ))}
        </div>

        <Section title="Tài khoản" className="px-5 mt-10">
           <div className="p-6 bg-surface-elevated/30 rounded-[2.5rem] border border-dashed border-error/20 space-y-4">
             <Button 
               variant="outline" 
               fullWidth
               className="border-error/20 text-error hover:bg-error/5 rounded-2xl h-14 font-black italic tracking-widest text-xs"
             >
                YÊU CẦU XÓA TÀI KHOẢN
             </Button>
             <CaptionText align="center" className="opacity-60 leading-tight italic">
                Khi xóa tài khoản, tất cả lịch sử đơn hàng, điểm thưởng và phần thưởng của bạn sẽ biến mất vĩnh viễn và không thể khôi phục.
             </CaptionText>
           </div>
        </Section>
      </div>
    </PageContainer>
  );
};
