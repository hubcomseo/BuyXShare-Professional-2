import React, { useState, useMemo } from 'react';
import { Star, MessageCircleHeart, ThumbsUp, Heart } from 'lucide-react';
import { SectionTitle, Text, CaptionText, Eyebrow, BodyText, MetricText } from '../../ui/Typography';
import { Button } from '../../ui/Button';
import { Textarea } from '../../ui/Textarea';
import { cn } from '../../../lib/utils';
import { useStore } from '../../../store';

interface Review {
  id: string;
  author: string;
  rating: number;
  content: string;
  date: string;
  likes: number;
}

const MOCK_REVIEWS: Review[] = [
  {
    id: '1',
    author: 'Nguyễn Văn A',
    rating: 5,
    content: 'Chất liệu cực kì thoải mái, màu sắc ngoài đời đẹp hơn trong hình. Thực sự thấy xứng đáng và sẽ ủng hộ shop dài lâu ❤️',
    date: '12/05/2026',
    likes: 12
  },
  {
    id: '2',
    author: 'Trần Thị B',
    rating: 4,
    content: 'Giao hàng nhanh, đóng gói cẩn thận. Sản phẩm tốt trong tầm giá, chỉ có điều form hơi rộng một xíu.',
    date: '10/05/2026',
    likes: 3
  }
];

export const ProductReviewsSection = ({ className }: { className?: string }) => {
  const { appMode } = useStore();
  const [reviews, setReviews] = useState<Review[]>(MOCK_REVIEWS);
  const [isWriting, setIsWriting] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newContent, setNewContent] = useState('');

  const primaryColorClass = appMode === 'customer' ? 'text-customer-primary' : 'text-partner-primary';
  const primaryBgClass = appMode === 'customer' ? 'bg-customer-primary' : 'bg-partner-primary';

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
    : '0.0';

  const ratingCounts = useMemo(() => {
    const counts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    reviews.forEach(r => {
      if (r.rating >= 1 && r.rating <= 5) {
        counts[r.rating as keyof typeof counts]++;
      }
    });
    return counts;
  }, [reviews]);

  const handleSubmit = () => {
    if (!newContent.trim()) return;
    
    const newReview: Review = {
      id: Date.now().toString(),
      author: 'Bạn',
      rating: newRating,
      content: newContent,
      date: new Date().toLocaleDateString('vi-VN'),
      likes: 0
    };

    setReviews([newReview, ...reviews]);
    setIsWriting(false);
    setNewContent('');
    setNewRating(5);
  };

  return (
    <div className={cn("space-y-8", className)}>
      <div className="flex flex-col gap-1">
        <SectionTitle size="lg" className="m-0 flex items-center gap-2">
          Góc Chia Sẻ <MessageCircleHeart className={cn("w-6 h-6", primaryColorClass)} />
        </SectionTitle>
        <BodyText variant="body-sm" color="muted">Những trải nghiệm chân thật nhất từ cộng đồng</BodyText>
      </div>

      {/* Summary Box */}
      <div className="bg-bg-soft rounded-[24px] p-6 border border-border-subtle flex items-center justify-between shadow-sm">
        <div className="flex flex-col items-center justify-center gap-1">
          <MetricText size="lg" color="dark">{averageRating}</MetricText>
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className={cn("fill-amber-400 text-amber-400", i >= Math.round(Number(averageRating)) && "opacity-30")} />
            ))}
          </div>
          <CaptionText color="muted" weight={600} className="mt-1">{reviews.length} đánh giá</CaptionText>
        </div>
        
        <div className="flex flex-col gap-1.5 flex-1 max-w-[180px]">
          {[5, 4, 3, 2, 1].map(stars => {
            const count = ratingCounts[stars as keyof typeof ratingCounts];
            const percentage = reviews.length > 0 ? (count / reviews.length) * 100 : 0;
            return (
              <div key={stars} className="flex items-center gap-2">
                <CaptionText weight={700} color="dark" className="w-[10px] text-center">{stars}</CaptionText>
                <div className="w-[10px]">
                  <Star size={10} className="fill-amber-400 text-amber-400" />
                </div>
                <div className="flex-1 h-1.5 bg-border-subtle rounded-full overflow-hidden">
                  <div 
                    className={cn("h-full rounded-full transition-all duration-1000", primaryBgClass)}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Write Review Section */}
      {!isWriting ? (
        <Button 
          variant="outline" 
          fullWidth 
          onClick={() => setIsWriting(true)}
          className={cn(
            "h-14 border-dashed border-2 rounded-[20px] transition-all hover:bg-bg-soft hover:scale-[1.02]",
            primaryColorClass,
            appMode === 'customer' ? "hover:border-customer-primary/50" : "hover:border-partner-primary/50"
          )}
        >
          <span className="font-bold">✨ Chia sẻ cảm nhận của bạn</span>
        </Button>
      ) : (
        <div className="bg-white rounded-[24px] p-5 shadow-xl shadow-black/5 border border-border-default space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="flex flex-col gap-3">
            <Text variant="h3" color="dark">Mức độ hài lòng của bạn?</Text>
            <div className="flex gap-2 justify-center py-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button 
                  key={star} 
                  onClick={() => setNewRating(star)}
                  className="p-2 focus:outline-none transition-transform active:scale-90 hover:scale-110"
                >
                  <Star 
                    strokeWidth={star <= newRating ? 0 : 2}
                    className={cn(
                      "w-8 h-8 transition-colors", 
                      star <= newRating ? "fill-amber-400 text-amber-400 scale-110" : "text-border-strong"
                    )} 
                  />
                </button>
              ))}
            </div>
            <div className="text-center h-4">
              <CaptionText color="muted" weight={600} className="italic">
                {newRating === 5 && "Tuyệt vời! 😍"}
                {newRating === 4 && "Rất tốt! 😌"}
                {newRating === 3 && "Bình thường 😐"}
                {newRating === 2 && "Tệ 😞"}
                {newRating === 1 && "Rất tệ 🤬"}
              </CaptionText>
            </div>
          </div>
          <Textarea 
            placeholder="Chia sẻ thêm chi tiết để giúp những người mua sau nhé..." 
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            className="w-full bg-bg-soft border-transparent focus:bg-white rounded-[16px]"
            rows={4}
          />
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="flex-1 rounded-[16px]"
              onClick={() => setIsWriting(false)}
            >
              Để sau
            </Button>
            <Button 
              variant={appMode === 'customer' ? 'customer' : 'partner'} 
              className="flex-1 rounded-[16px]"
              disabled={!newContent.trim()}
              onClick={handleSubmit}
            >
              Gửi chia sẻ
            </Button>
          </div>
        </div>
      )}

      {/* Review List */}
      <div className="space-y-5">
        {reviews.map((review) => {
          // get initials for avatar
          const initials = review.author.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
          
          return (
            <div key={review.id} className="p-5 bg-white border border-border-subtle rounded-[24px] shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-white font-bold", primaryBgClass)}>
                    {initials}
                  </div>
                  <div className="space-y-0.5">
                    <Text variant="body-md" weight={700}>{review.author}</Text>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          className={cn(
                            "w-3 h-3",
                            i < review.rating ? "fill-amber-400 text-amber-400" : "fill-border-strong text-border-strong opacity-30"
                          )} 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <CaptionText color="muted">{review.date}</CaptionText>
              </div>
              <div className="pl-13">
                <BodyText className="leading-[1.6]">
                  {review.content}
                </BodyText>
                {review.likes > 0 && (
                   <div className="mt-3 flex items-center gap-1.5 text-text-muted">
                     <ThumbsUp size={14} />
                     <CaptionText weight={600}>{review.likes} người thấy hữu ích</CaptionText>
                   </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      {reviews.length > 2 && (
        <Button variant="ghost" fullWidth className={cn("mt-2 rounded-[16px]", primaryColorClass)}>
          Đọc tất cả bình luận
        </Button>
      )}
    </div>
  );
};
