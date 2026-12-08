import { useTranslations } from 'next-intl';
import Panel from '@/components/ui/Panel';
import { identityBytes, toHexRows, type HexRow } from '@/data/hexdump';

function Rows({ rows, className }: { rows: HexRow[]; className: string }) {
  return (
    <div className={`${className} whitespace-pre leading-[1.65]`}>
      {rows.map((row) => (
        <div key={row.offset} className="py-[3px]">
          <span className="text-muted">{row.offset}</span>
          {'  '}
          {row.hex}
          {'  '}
          <span className="text-accent">|{row.ascii}|</span>
        </div>
      ))}
    </div>
  );
}

const words = String.fromCharCode(...identityBytes)
  .split('\0')
  .filter(Boolean)
  .join(', ');

export default function HexDump() {
  const t = useTranslations('hex');
  return (
    <Panel title={t('title')} aside={t('file')}>
      {/* Both layouts are rendered; CSS container queries pick the one that fits */}
      <div className="hex px-4 py-[15px]">
        <div aria-hidden="true">
          <Rows rows={toHexRows(identityBytes, 16)} className="hex-wide" />
          <Rows rows={toHexRows(identityBytes, 8)} className="hex-narrow" />
        </div>
        <p className="sr-only">{words}</p>
      </div>
    </Panel>
  );
}
