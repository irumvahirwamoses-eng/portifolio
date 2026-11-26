import { useMemo } from 'react';
import { buildContributionWeeks, type GitHubEvent } from '@/lib/github';
import { formatDate } from '@/lib/utils';

export function ContributionGraph({ events }: { events: GitHubEvent[] }) {
  const weeks = useMemo(() => buildContributionWeeks(events), [events]);
  const months = useMemo(() => {
    const labels: { label: string; index: number }[] = [];
    let last = '';
    weeks.forEach((week, index) => {
      const month = formatDate(week.days[0].date.toISOString(), { month: 'short' });
      if (month !== last && index < weeks.length - 2) {
        labels.push({ label: month, index });
        last = month;
      }
    });
    return labels;
  }, [weeks]);

  const total = weeks.flatMap((week) => week.days).reduce((sum, day) => sum + day.count, 0);

  return (
    <div className="contrib">
      <div className="contrib__head">
        <div>
          <strong>{total} contributions</strong>
          <span>in the last 6 months · public activity</span>
        </div>
        <span className="contrib__source">GitHub API</span>
      </div>
      <div className="contrib__chart" role="img" aria-label={`${total} public contributions in the last 26 weeks`}>
        <div className="contrib__months" aria-hidden="true">
          {months.map((month) => (
            <span key={`${month.label}-${month.index}`} style={{ gridColumn: month.index + 1 }}>
              {month.label}
            </span>
          ))}
        </div>
        <div className="contrib__days" aria-hidden="true">
          <span>Mon</span>
          <span>Wed</span>
          <span>Fri</span>
        </div>
        <div className="contrib__grid">
          {weeks.map((week, weekIndex) => (
            <div className="contrib__week" key={weekIndex}>
              {week.days.map((day) => (
                <span
                  key={day.date.toISOString()}
                  className={`contrib__cell contrib__cell--${day.level}`}
                  title={`${formatDate(day.date.toISOString())} · ${day.count} contribution${day.count === 1 ? '' : 's'}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="contrib__legend">
        <span>Less</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <i key={level} className={`contrib__cell contrib__cell--${level}`} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
