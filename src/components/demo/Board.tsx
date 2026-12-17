'use client';

import { usePortfolioLocale } from './locale';
import React, { useEffect, useState } from 'react';
import { ActivityCalendar, type Activity } from 'react-activity-calendar';
import { Tooltip } from 'react-tooltip';

type ContributionsResponse = {
  contributions: Activity[];
  totals: { github: number; gitlab: number };
  sources: { github: boolean; gitlab: boolean };
};

/** Beitragskalender in Abstufungen der Akzentfarbe */
const CALENDAR_THEME = { dark: ['#161615', '#3d1f12', '#6b3014', '#b04a1c', '#ff6a2b'] };

const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];

const formatDay = (date: string, locale: 'de' | 'en') =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString(locale === 'de' ? 'de-DE' : 'en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

/**
 * Aktivität aus GitHub und GitLab in einem Kalender, Tag für Tag addiert.
 * Daten kommen von /api/contributions.
 */
export default function ContributionCalendar() {
  const { t, locale } = usePortfolioLocale();
  const [data, setData] = useState<ContributionsResponse | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (!data) return;
    const svg = document.querySelector('#aktivitaet svg');
    let el = svg?.parentElement;
    while (el) {
      if (el.scrollWidth > el.clientWidth) {
        el.scrollLeft = el.scrollWidth;
        break;
      }
      if (el.id === 'aktivitaet') break;
      el = el.parentElement;
    }
  }, [data]);

  useEffect(() => {
    let active = true;
    fetch('/api/contributions')
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((json: ContributionsResponse) => active && setData(json))
      .catch(() => active && setFailed(true));
    return () => {
      active = false;
    };
  }, []);

  const board = React.useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!data || !board.current) return;
    const root = board.current,
      days = data.contributions;
    const stats = root.querySelectorAll<HTMLElement>('.statsAS strong');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const cells = root.querySelectorAll<SVGElement>('[data-tooltip-id]');
    cells.forEach((cell) => {
      const index = days.findIndex((d) => d.date === cell.getAttribute('data-date'));
      cell.style.setProperty('--lag', (Math.max(0, index) * 1400) / days.length + 'ms');
    });
    let frame = 0,
      start = 0,
      n = 0,
      sum = 0,
      active = 0,
      peak = 0;
    function tick(time: number) {
      if (!start) start = time;
      const limit = motion.matches
        ? days.length
        : Math.min(days.length, Math.floor(((time - start) / 1400) * days.length));
      while (n < limit) {
        const count = days[n++].count;
        sum += count;
        active += Number(count > 0);
        peak = Math.max(peak, count);
      }
      stats.forEach((s, i) => (s.textContent = String([sum, active, peak][i])));
      if (n < days.length) frame = requestAnimationFrame(tick);
      else root.className = 'boardAS done';
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        root.className = 'boardAS drawing';
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.12 },
    );
    io.observe(root);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [data]);

  if (failed) {
    return <p className="text-sm text-muted">{t("Der Aktivitätskalender lässt sich gerade nicht laden.", "The contribution calendar is temporarily unavailable.")}</p>;
  }

  return (
    <div ref={board} className="boardAS waiting">
      <ActivityCalendar
        data={data?.contributions ?? []}
        loading={!data}
        colorScheme="dark"
        blockSize={10}
        blockMargin={3}
        blockRadius={0}
        fontSize={11}
        theme={CALENDAR_THEME}
        labels={{
          totalCount: t('{{count}} Beiträge im letzten Jahr', '{{count}} contributions in the past year'),
          months: locale === 'de' ? MONTHS : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
          weekdays: locale === 'de' ? ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'] : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          legend: { less: t('Weniger', 'Less'), more: t('Mehr', 'More') },
        }}
        style={{ color: '#8e8d89' }}
        renderBlock={(block, activity) =>
          React.cloneElement(block, {
            'data-tooltip-id': 'contribution-tooltip',
            'data-tooltip-content': `${activity.count} ${activity.count === 1 ? t('Beitrag', 'contribution') : t('Beiträge', 'contributions')} ${t('am', 'on')} ${formatDay(activity.date, locale)}`,
          })
        }
      />
      <Tooltip id="contribution-tooltip" />
      {data && (
        <div className="statsAS">
          <div>
            <strong>0</strong>
            <span>{t("Beiträge", "Contributions")}</span>
          </div>
          <div>
            <strong>0</strong>
            <span>{t("Aktive Tage", "Active days")}</span>
          </div>
          <div>
            <strong>0</strong>
            <span>{t("Beiträge am stärksten Tag", "Most contributions in one day")}</span>
          </div>
        </div>
      )}
      {data && (
        <p className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.14em] text-faint">
          <span>
            GitHub{' '}
            <span className="text-fg">{data.sources.github ? data.totals.github : t('nicht erreichbar', 'unavailable')}</span>
          </span>
          <span>
            GitLab{' '}
            <span className="text-fg">{data.sources.gitlab ? data.totals.gitlab : t('nicht erreichbar', 'unavailable')}</span>
          </span>
        </p>
      )}
    </div>
  );
}
