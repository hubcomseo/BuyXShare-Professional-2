import React from 'react';
import { User, Camera, QrCode, Zap } from 'lucide-react';
import { Text, CaptionText } from '../ui/Typography';
import { IconButton } from '../ui';
import { cn } from '../../lib/utils';

interface ProfileHeaderProps {
  user: any;
  fileInputRef: React.RefObject<HTMLInputElement>;
  onAvatarClick: () => void;
  onAvatarSelect: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onQrClick?: () => void;
  t: (key: string) => string;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  user,
  fileInputRef,
  onAvatarClick,
  onAvatarSelect,
  onQrClick,
  t
}) => {
  return (
    <div className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div 
            className="w-20 h-20 rounded-[2rem] bg-surface border-2 border-surface shadow-xl p-0.5 relative cursor-pointer overflow-hidden group active:scale-95 transition-all"
            onClick={onAvatarClick}
          >
            {user?.avatar ? (
              <img src={user.avatar} className="w-full h-full object-cover rounded-[1.8rem]" alt="Avatar" />
            ) : (
              <div className="w-full h-full bg-bg-soft rounded-[1.8rem] flex items-center justify-center text-text-muted">
                <User size={32} strokeWidth={1.5} />
              </div>
            )}
            
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Camera size={20} className="text-white" />
            </div>
          </div>
          <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-success border-2 border-surface rounded-full shadow-lg flex items-center justify-center">
             <Zap size={12} className="text-white fill-white" />
          </div>
          <input 
            type="file" 
            ref={fileInputRef}
            className="hidden" 
            accept="image/*"
            onChange={onAvatarSelect}
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <Text variant="h2" weight={800} className="text-text-primary truncate leading-tight tracking-tight">
              {user?.name || t('profile_dex_member')}
            </Text>
          </div>
          <div className="flex items-center gap-1.5 opacity-60">
             <CaptionText className="truncate font-medium">
               {user?.email || 'user@dexspace.vn'}
             </CaptionText>
          </div>
        </div>
      </div>

      <IconButton 
        variant="outline" 
        size="lg" 
        className="bg-surface rounded-2xl w-12 h-12 shadow-sm border-border-subtle"
        icon={<QrCode size={22} />}
        label="QR Code"
        onClick={onQrClick}
      />
    </div>
  );
};
