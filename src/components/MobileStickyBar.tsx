import React, { useState, useEffect } from 'react';
import { QrCode } from 'lucide-react';
import { PackOption } from '../types/order';
import { formatINR } from '../utils/orderUtils';

interface MobileStickyBarProps {
  selectedPack: PackOption;
  onOrderClick: () => void;
}

export const MobileStickyBar: React.FC<MobileStickyBarProps> = ({
  selectedPack,
  onOrderClick,
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 460);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 inset-x-0 z-30 lg:hidden transition-transform duration-300 ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-ivory/95 backdrop-blur-lg border-t border-espresso/12 px-4 py-3 shadow-[0_-10px_30px_-10px_rgba(35,23,18,0.18)] flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase tracking-wider text-papaya truncate">
            {selectedPack.shortLabel} • Speed Post +₹99
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-lg font-bold text-espresso leading-tight">
              {formatINR(selectedPack.price)}
            </span>
            <span className="text-xs text-espresso-muted line-through">
              {formatINR(selectedPack.mrp)}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={onOrderClick}
          className="px-5 py-3 rounded-full bg-papaya text-white text-xs font-bold shadow-glow flex items-center gap-2 shrink-0 active:scale-[0.98]"
        >
          <QrCode className="w-4 h-4" />
          <span>Order &amp; Pay QR</span>
        </button>
      </div>
    </div>
  );
};
