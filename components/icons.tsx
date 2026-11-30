type IconName = "leaf" | "sprout" | "trees" | "chat" | "pin" | "check" | "instagram" | "menu" | "close";

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={className ? `icon ${className}` : "icon"} aria-hidden="true">
      <use href={`#i-${name}`} />
    </svg>
  );
}

export function IconLibrary() {
  return (
    <svg className="icon-library" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <symbol id="i-leaf" viewBox="0 0 24 24">
        <path d="M20.5 3.5c1.1 7.2-2.1 14.4-8.5 14.4a6.1 6.1 0 0 1-6-6c0-6.2 7.2-9.1 14.5-8.4ZM3.5 21 15 9.5" />
      </symbol>
      <symbol id="i-sprout" viewBox="0 0 24 24">
        <path d="M12 21v-8m0 2C5 15 3 11 3 7c5 0 9 1.5 9 8Zm0-2c0-6 4-9 9-9 0 5-3 9-9 9ZM8.5 21h7" />
      </symbol>
      <symbol id="i-trees" viewBox="0 0 24 24">
        <path d="M9 3 4 10h2.5L3 15h12l-3.5-5H14L9 3Zm0 12v5m7-11 2-3 4 6h-2l2.5 4h-5.2m.7 0v4" />
      </symbol>
      <symbol id="i-chat" viewBox="0 0 24 24">
        <path d="M21 11.5a8.5 8.5 0 0 1-8.5 8.5 8.4 8.4 0 0 1-4.3-1.2L3 20l1.1-4.8A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M9 9.5h7m-7 4h5" />
      </symbol>
      <symbol id="i-pin" viewBox="0 0 24 24">
        <path d="M19 10c0 5-7 10.5-7 10.5S5 15 5 10a7 7 0 0 1 14 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </symbol>
      <symbol id="i-check" viewBox="0 0 24 24">
        <path d="m5 12 4 4L19 6" />
      </symbol>
      <symbol id="i-instagram" viewBox="0 0 24 24">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M17.5 6.5h.01" />
      </symbol>
      <symbol id="i-menu" viewBox="0 0 24 24">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </symbol>
      <symbol id="i-close" viewBox="0 0 24 24">
        <path d="m6 6 12 12M18 6 6 18" />
      </symbol>
    </svg>
  );
}
