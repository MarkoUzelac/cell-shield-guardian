import { useTranslation } from 'react-i18next';

interface RadarDisplayProps {
  isScanning: boolean;
  detectedCount: number;
  suspiciousCount?: number;
}

/**
 * This web build has no access to the device baseband or an SDR receiver.
 * Keep the radar as a static reference graphic: never animate fake sweeps,
 * create random blips, or label browser data as radio detections.
 */
export const RadarDisplay = ({
  isScanning: _isScanning,
  detectedCount: _detectedCount,
  suspiciousCount: _suspiciousCount = 0,
}: RadarDisplayProps) => {
  const { t } = useTranslation();

  return (
    <div className="relative w-48 h-48" role="img" aria-label={t('components.dashboard.radarDisplay.noSource')}>
      <svg className="w-full h-full" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="radarBg" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.05" />
            <stop offset="100%" stopColor="hsl(var(--background))" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="100" cy="100" r="85" fill="url(#radarBg)" />
        {[20, 40, 60, 80].map((r, i) => (
          <g key={r}>
            <circle cx="100" cy="100" r={r} fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.4" />
            <text x="102" y={100 - r + 3} fill="hsl(var(--muted-foreground))" fontSize="5" opacity="0.5">
              {(i + 1) * 500}m
            </text>
          </g>
        ))}
        <line x1="100" y1="16" x2="100" y2="184" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.25" />
        <line x1="16" y1="100" x2="184" y2="100" stroke="hsl(var(--border))" strokeWidth="0.5" opacity="0.25" />
        <line x1="43" y1="43" x2="157" y2="157" stroke="hsl(var(--border))" strokeWidth="0.3" opacity="0.15" />
        <line x1="157" y1="43" x2="43" y2="157" stroke="hsl(var(--border))" strokeWidth="0.3" opacity="0.15" />
        <text x="100" y="12" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="6" fontWeight="bold">N</text>
        <text x="100" y="196" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="6">S</text>
        <text x="192" y="103" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="6">E</text>
        <text x="8" y="103" textAnchor="middle" fill="hsl(var(--muted-foreground))" fontSize="6">W</text>
        <circle cx="100" cy="100" r="3" fill="hsl(var(--muted-foreground))" opacity="0.55" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-center max-w-24">
          <div className="text-sm font-bold text-muted-foreground font-mono leading-none">—</div>
          <div className="text-[9px] text-muted-foreground uppercase tracking-wider mt-1">
            {t('components.dashboard.radarDisplay.noSource')}
          </div>
        </div>
      </div>
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-muted" />
        <span className="text-[10px] text-muted-foreground font-mono">
          {t('components.dashboard.radarDisplay.unavailable')}
        </span>
      </div>
    </div>
  );
};
