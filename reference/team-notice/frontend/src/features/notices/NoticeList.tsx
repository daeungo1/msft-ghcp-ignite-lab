import { formatCreatedAt } from './model';
import type { Notice } from './model';

export interface NoticeListProps {
  notices: Notice[];
}

export function NoticeList({ notices }: NoticeListProps) {
  return (
    <ul className="notice-list" aria-label="공지 목록">
      {notices.map((notice) => (
        <li key={notice.id} className="notice-item">
          <article>
            <header className="notice-item__header">
              <h3 className="notice-item__title">{notice.title}</h3>
              <time className="notice-item__time" dateTime={notice.createdAt}>
                {formatCreatedAt(notice.createdAt)}
              </time>
            </header>
            <p className="notice-item__body">{notice.body}</p>
          </article>
        </li>
      ))}
    </ul>
  );
}
