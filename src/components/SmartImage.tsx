import React, { useState, useEffect } from 'react';
import { Coffee, ImagePlus, Sparkles, MessageSquareQuote } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  fileName: string;
  folderHint: string;
  label?: string;
  aspectHint?: string;
  className?: string;
  imgClassName?: string;
  variant?: 'product' | 'review' | 'editorial';
  onStatusChange?: (loaded: boolean) => void;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  fileName,
  folderHint,
  label,
  aspectHint,
  className = '',
  imgClassName = 'object-cover object-center',
  variant = 'product',
  onStatusChange,
}) => {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [src]);

  const handleLoad = () => {
    setLoaded(true);
    setFailed(false);
    onStatusChange?.(true);
  };

  const handleError = () => {
    setFailed(true);
    setLoaded(false);
    onStatusChange?.(false);
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={handleLoad}
          onError={handleError}
          className={`w-full h-full transition-all duration-500 ${imgClassName} ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
          }`}
        />
      )}

      {(failed || !loaded) && (
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center p-5 text-center select-none ${
            variant === 'editorial'
              ? 'bg-gradient-to-br from-[#2B1D16] via-[#3A241B] to-[#1D130E] text-ivory'
              : variant === 'review'
              ? 'bg-gradient-to-br from-[#FBF8F3] via-[#F2E9DD] to-[#EAD8CA] text-espresso'
              : 'bg-gradient-to-br from-[#F6EFE6] via-[#EFE0D2] to-[#E5C8B8] text-espresso'
          }`}
        >
          {/* Decorative soft organic rings */}
          <div
            className={`absolute -top-12 -right-12 w-40 h-40 rounded-full blur-2xl pointer-events-none ${
              variant === 'editorial' ? 'bg-papaya/25' : 'bg-papaya/20'
            }`}
          />
          <div
            className={`absolute -bottom-14 -left-10 w-44 h-44 rounded-full blur-2xl pointer-events-none ${
              variant === 'editorial' ? 'bg-gold/15' : 'bg-blush/50'
            }`}
          />

          <div
            className={`relative z-10 flex flex-col items-center max-w-[240px] ${
              variant === 'review' ? 'gap-2.5' : 'gap-3.5'
            }`}
          >
            <div
              className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shadow-sm border ${
                variant === 'editorial'
                  ? 'bg-white/10 border-white/15 text-papaya-light'
                  : 'bg-white/75 border-espresso/10 text-papaya'
              }`}
            >
              {variant === 'review' ? (
                <MessageSquareQuote className="w-6 h-6" />
              ) : variant === 'editorial' ? (
                <Sparkles className="w-6 h-6" />
              ) : (
                <Coffee className="w-6 h-6" />
              )}
            </div>

            {label && (
              <p
                className={`font-serif text-xl sm:text-2xl font-semibold tracking-tight leading-tight ${
                  variant === 'editorial' ? 'text-ivory' : 'text-espresso'
                }`}
              >
                {label}
              </p>
            )}

            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border backdrop-blur-sm ${
                variant === 'editorial'
                  ? 'bg-white/10 border-white/15 text-ivory/90'
                  : 'bg-white/75 border-espresso/10 text-espresso/80'
              }`}
            >
              <ImagePlus className="w-3.5 h-3.5 text-papaya" />
              <span>{fileName}</span>
            </div>

            <p
              className={`text-[11px] leading-relaxed ${
                variant === 'editorial' ? 'text-ivory/65' : 'text-espresso-muted'
              }`}
            >
              Paste into <code className="font-mono text-[10px] opacity-90">{folderHint}</code>
              {aspectHint ? ` • ${aspectHint}` : ''}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
