import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Text, Heading } from '../ui/Typography';
import { Button } from '../ui';

interface JackpotWinnerCardProps {
  id: string;
  ticketCode: string;
}

export const JackpotWinnerCard: React.FC<JackpotWinnerCardProps> = ({ id, ticketCode }) => {
  const navigate = useNavigate();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative group w-full"
    >
       <div className="bg-bg-base rounded-2xl border border-accent/40 shadow-xl shadow-accent/40 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/60 hover:border-accent/80 group-hover:-translate-y-1 p-4 sm:p-6 relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 sm:gap-6 min-h-[100px] overflow-hidden">
              {/* Glows */}
             <div className="absolute right-0 top-0 w-32 h-32 bg-accent/10 rounded-full blur-[40px] -mr-16 -mt-16 pointer-events-none" />
             <div className="absolute left-0 bottom-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-[30px] -ml-12 pointer-events-none" />
             
             {/* Holographic grid */}
             <div className="absolute inset-0 z-0 bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px] opacity-[0.03] mix-blend-multiply pointer-events-none" />

             <div className="flex items-center gap-4 sm:gap-6 relative z-10">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-white rounded-lg flex items-center justify-center relative border border-accent/20 shadow-sm group-hover:scale-105 transition-transform duration-500">
                   <Award size={22} className="text-accent relative z-10" />
                   <div className="absolute inset-0 bg-accent rounded-lg blur-md opacity-[0.1] animate-pulse"></div>
                </div>
                <div className="space-y-0.5 sm:space-y-1">
                   <div className="flex items-center gap-2">
                      <Text variant="label" weight={900} className="text-accent text-[8.5px] sm:text-[9.5px] uppercase tracking-[0.25em] font-heading italic">JACKPOT WINNER</Text>
                      <span className="flex h-1.5 w-1.5 rounded-full bg-accent animate-ping shadow-[0_0_8px_rgba(0,217,145,1)]" />
                   </div>
                   <Heading variant="h3" color="dark" className="font-black italic text-xl sm:text-3xl leading-none tracking-tighter drop-shadow-sm text-text-primary">
                      {ticketCode}
                   </Heading>
                </div>
             </div>
             
             <Button 
               variant="reward"
               size="sm" 
               onClick={() => navigate(`/app/rewards/${id}`)}
               important
               className="w-full sm:w-auto px-5 sm:px-8 h-10 sm:h-12 uppercase tracking-[0.15em] relative z-10 font-black sm:text-sm rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)]"
             >
               NHẬN THƯỞNG
             </Button>
        </div>
    </motion.div>
  );
};
