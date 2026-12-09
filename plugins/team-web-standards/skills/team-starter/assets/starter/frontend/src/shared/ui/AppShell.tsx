import type { ReactNode } from 'react';
import { STANDARD_LABEL, TEAM_STANDARD } from './standard';

export interface AppShellProps {
  appName: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}

export function AppShell({ appName, description, actions, children }: AppShellProps) {
  return (
    <div className="ct-shell">
      <a className="ct-skip-link" href="#main-content">
        본문으로 건너뛰기
      </a>
      <header className="ct-shell__header">
        <div className="ct-shell__bar">
          <div className="ct-shell__brand">
            <span className="ct-shell__logo" aria-hidden="true">
              {TEAM_STANDARD.organization.charAt(0)}
            </span>
            <div>
              <p className="ct-shell__org">{TEAM_STANDARD.organization}</p>
              <h1 className="ct-shell__title">{appName}</h1>
              {description ? <p className="ct-shell__description">{description}</p> : null}
            </div>
          </div>
          {actions ? <div className="ct-shell__actions">{actions}</div> : null}
        </div>
      </header>
      <main id="main-content" className="ct-shell__main" tabIndex={-1}>
        {children}
      </main>
      <footer className="ct-shell__footer">
        <div className="ct-shell__footer-bar">
          <span className="ct-badge">{STANDARD_LABEL}</span>
          <dl className="ct-titleblock" aria-label="표준 정보">
            <dt>APP</dt>
            <dd>{appName}</dd>
            <dt>DESIGN</dt>
            <dd>Contoso Blueprint</dd>
          </dl>
          <span className="ct-shell__credit">Built with GitHub Copilot · Spec Kit · Team Plugin</span>
        </div>
      </footer>
    </div>
  );
}
