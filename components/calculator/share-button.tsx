'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Copy, Check, Share2 } from 'lucide-react';
import { CalculationResult } from '@/lib/calculate';
import { formatCurrency, formatNumber } from '@/lib/format';

interface ShareButtonProps {
  results: CalculationResult;
  streams: number;
}

export function ShareButton({ results, streams }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const shareText = `I estimated my streaming royalties: ${formatNumber(streams)} streams ≈ ${formatCurrency(results.minEarnings)} - ${formatCurrency(results.maxEarnings)} on ${results.platform.name}`;

  const handleCopy = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    await navigator.clipboard.writeText(`${shareText}\n\nCalculate yours: ${url}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: 'My Streaming Royalty Estimate',
        text: shareText,
        url: window.location.href,
      });
    } else {
      handleCopy();
    }
  };

  return (
    <div className="flex gap-2">
      <Button variant="outline" size="sm" onClick={handleCopy}>
        {copied ? <Check className="w-4 h-4 mr-2" /> : <Copy className="w-4 h-4 mr-2" />}
        {copied ? 'Copied!' : 'Copy'}
      </Button>
      <Button variant="outline" size="sm" onClick={handleShare}>
        <Share2 className="w-4 h-4 mr-2" />
        Share
      </Button>
    </div>
  );
}
