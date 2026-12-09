import { formatCreatedAt } from './model';
import type { Notice } from './model';

export interface NoticeListProps {
  notices: Notice[];
  /** The notice that was just registered; only it plays the reveal motion. */
  highlightId?: number;
}

export function NoticeList({ notices, highlightId }: NoticeListProps) {
  return (
    <ul className="notice-list" aria-label="공지 목록">
      {notices.map((notice) => {
        const titleId = `notice-${notice.id}-title`;
        return (
          <li key={notice.id} className={notice.id === highlightId ? 'notice-item ct-reveal' : 'notice-item'}>
            <article aria-labelledby={titleId}>
              <p className="ct-meta">
                No. {String(notice.id).padStart(2, '0')} ·{' '}
                <time dateTime={notice.createdAt}>{formatCreatedAt(notice.createdAt)}</time>
              </p>
              <h4 id={titleId} className="notice-item__title">
                {notice.title}
              </h4>
              <p className="notice-item__body">{notice.body}</p>
            </article>
          </li>
        );
      })}
    </ul>
  );
}
