import React from 'react';
import type { TooltipState } from '../types';

interface TooltipProps {
  tooltip: TooltipState;
}

export const Tooltip: React.FC<TooltipProps> = ({ tooltip }) => {
  if (!tooltip.visible || !tooltip.content) return null;

  const pad = 14;
  const maxWidth = 280;
  const estHeight = 120;
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1440;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 900;

  let left = tooltip.x + pad;
  let top = tooltip.y - estHeight / 2;

  if (left + maxWidth > vw - 12) {
    left = Math.max(12, tooltip.x - maxWidth - pad);
  }
  if (top < 12) top = 12;
  if (top + estHeight > vh - 12) {
    top = Math.max(12, vh - estHeight - 12);
  }

  return (
    <div
      style={{ left: `${left}px`, top: `${top}px` }}
      className="chart-tooltip fixed z-50 bg-on-surface text-surface-card rounded-md px-3.5 py-2.5 shadow-lg text-body-sm max-w-xs border border-outline/20"
    >
      {tooltip.content}
    </div>
  );
};
