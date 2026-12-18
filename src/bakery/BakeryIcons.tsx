export function BouleMark() {
  return (
    <svg className="mark" viewBox="0 0 10 7" width={40} height={28} aria-hidden="true">
      <rect x="3.09" y="0.09" width=".82" height=".82" />
      <rect x="4.09" y="0.09" width=".82" height=".82" />
      <rect x="5.09" y="0.09" width=".82" height=".82" />
      <rect x="6.09" y="0.09" width=".82" height=".82" />
      <rect x="1.09" y="1.09" width=".82" height=".82" />
      <rect x="2.09" y="1.09" width=".82" height=".82" />
      <rect x="3.09" y="1.09" width=".82" height=".82" />
      <rect x="4.09" y="1.09" width=".82" height=".82" />
      <rect x="5.09" y="1.09" width=".82" height=".82" />
      <rect x="6.09" y="1.09" width=".82" height=".82" />
      <rect x="7.09" y="1.09" width=".82" height=".82" />
      <rect x="8.09" y="1.09" width=".82" height=".82" />
      <rect x="0.09" y="2.09" width=".82" height=".82" />
      <rect x="1.09" y="2.09" width=".82" height=".82" />
      <rect x="2.09" y="2.09" width=".82" height=".82" />
      <rect x="4.09" y="2.09" width=".82" height=".82" />
      <rect x="5.09" y="2.09" width=".82" height=".82" />
      <rect x="7.09" y="2.09" width=".82" height=".82" />
      <rect x="8.09" y="2.09" width=".82" height=".82" />
      <rect x="0.09" y="3.09" width=".82" height=".82" />
      <rect x="1.09" y="3.09" width=".82" height=".82" />
      <rect x="3.09" y="3.09" width=".82" height=".82" />
      <rect x="4.09" y="3.09" width=".82" height=".82" />
      <rect x="6.09" y="3.09" width=".82" height=".82" />
      <rect x="7.09" y="3.09" width=".82" height=".82" />
      <rect x="9.09" y="3.09" width=".82" height=".82" />
      <rect x="0.09" y="4.09" width=".82" height=".82" />
      <rect x="1.09" y="4.09" width=".82" height=".82" />
      <rect x="2.09" y="4.09" width=".82" height=".82" />
      <rect x="3.09" y="4.09" width=".82" height=".82" />
      <rect x="4.09" y="4.09" width=".82" height=".82" />
      <rect x="5.09" y="4.09" width=".82" height=".82" />
      <rect x="6.09" y="4.09" width=".82" height=".82" />
      <rect x="7.09" y="4.09" width=".82" height=".82" />
      <rect x="8.09" y="4.09" width=".82" height=".82" />
      <rect x="9.09" y="4.09" width=".82" height=".82" />
      <rect x="0.09" y="5.09" width=".82" height=".82" />
      <rect x="1.09" y="5.09" width=".82" height=".82" />
      <rect x="2.09" y="5.09" width=".82" height=".82" />
      <rect x="3.09" y="5.09" width=".82" height=".82" />
      <rect x="4.09" y="5.09" width=".82" height=".82" />
      <rect x="5.09" y="5.09" width=".82" height=".82" />
      <rect x="6.09" y="5.09" width=".82" height=".82" />
      <rect x="7.09" y="5.09" width=".82" height=".82" />
      <rect x="8.09" y="5.09" width=".82" height=".82" />
      <rect x="9.09" y="5.09" width=".82" height=".82" />
      <rect x="1.09" y="6.09" width=".82" height=".82" />
      <rect x="2.09" y="6.09" width=".82" height=".82" />
      <rect x="3.09" y="6.09" width=".82" height=".82" />
      <rect x="4.09" y="6.09" width=".82" height=".82" />
      <rect x="5.09" y="6.09" width=".82" height=".82" />
      <rect x="6.09" y="6.09" width=".82" height=".82" />
      <rect x="7.09" y="6.09" width=".82" height=".82" />
      <rect x="8.09" y="6.09" width=".82" height=".82" />
    </svg>
  );
}

export function Chevron() {
  return (
    <svg className="arr" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M6.5 3.5 11 8l-4.5 4.5" />
    </svg>
  );
}

export function MoonIcon() {
  return (
    <svg className="i-moon" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
    </svg>
  );
}

export function SunIcon() {
  return (
    <svg className="i-sun" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

export function SocialNav({ contact = false } = {}) {
  return (
    <nav className={contact ? "contact-social" : "foot-social"} aria-label={contact ? "Message Gustav" : "Gustav elsewhere"}>
      {!contact && <a href="https://www.youtube.com/@gustavonline" target="_blank" rel="noopener noreferrer" aria-label="YouTube (opens in a new tab)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.2 31.2 0 0 0 0 12a31.2 31.2 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.2 31.2 0 0 0 24 12a31.2 31.2 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" /></svg>
      </a>}
      <a href="https://x.com/gustavonline" target="_blank" rel="noopener noreferrer" aria-label="X (opens in a new tab)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 3.1h3.7l-8 9.1 9.4 8.7h-7.4l-5.8-5.4-6.6 5.4H.5l8.6-9.6L0 3.1h7.6l5.2 4.8 6.1-4.8Zm-1.3 16.3h2L6.5 4.5H4.4l13.2 14.9Z" /></svg>
      </a>
      <a href="https://www.linkedin.com/in/gustavandersonn/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn (opens in a new tab)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.95v5.66H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.61 0 4.27 2.38 4.27 5.47v6.27ZM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12Zm1.78 13.02H3.54V9H7.1v11.45ZM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.23.8 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" /></svg>
      </a>
      {!contact && <a href="https://github.com/gustavonline" target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.04c-3.34.73-4.04-1.42-4.04-1.42-.55-1.38-1.33-1.75-1.33-1.75-1.09-.75.08-.74.08-.74 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.94 0-1.31.47-2.39 1.24-3.23-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.45 11.45 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.92 1.24 3.23 0 4.62-2.81 5.63-5.49 5.93.43.37.82 1.1.82 2.23v3.3c0 .32.22.69.83.57A12 12 0 0 0 12 .5Z" /></svg>
      </a>}
    </nav>
  );
}
