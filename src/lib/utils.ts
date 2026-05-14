import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

type SmoothScrollController = {
  scrollTo: (
    target: number | string | HTMLElement,
    options?: {
      offset?: number;
      duration?: number;
      immediate?: boolean;
      lock?: boolean;
      force?: boolean;
    }
  ) => void;
};

const DEFAULT_SYSTEM_BAR_HEIGHT = 32;
const SECTION_SCROLL_GAP = 12;

let smoothScrollController: SmoothScrollController | null = null;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function scrollToSection(sectionId: string) {
  if (typeof window === 'undefined') {
    return;
  }

  const target = document.getElementById(sectionId);
  if (target) {
    scrollToElement(target);
  }
}

export function setSmoothScrollController(controller: SmoothScrollController | null) {
  smoothScrollController = controller;
}

export function getSectionScrollOffset() {
  if (typeof document === 'undefined') {
    return DEFAULT_SYSTEM_BAR_HEIGHT + SECTION_SCROLL_GAP;
  }

  const systemBar = document.querySelector<HTMLElement>('[data-system-bar="true"]');
  return (systemBar?.offsetHeight ?? DEFAULT_SYSTEM_BAR_HEIGHT) + SECTION_SCROLL_GAP;
}

export function scrollToElement(target: HTMLElement, extraOffset = 0) {
  if (typeof window === 'undefined') {
    return;
  }

  const offset = getSectionScrollOffset() + extraOffset;

  if (smoothScrollController) {
    smoothScrollController.scrollTo(target, {
      offset: -offset,
      duration: 1,
      force: true,
    });
    return;
  }

  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({
    top: Math.max(0, top),
    behavior: 'smooth',
  });
}

export function openExternalLink(url: string, target: '_self' | '_blank' = '_blank') {
  if (typeof window === 'undefined') {
    return;
  }

  window.open(url, target, target === '_blank' ? 'noopener,noreferrer' : undefined);
}

export function downloadFile(url: string, fileName?: string) {
  if (typeof window === 'undefined') {
    return;
  }

  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName ?? '';
  anchor.rel = 'noopener';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function buildMailtoLink({
  to,
  subject,
  body,
}: {
  to: string;
  subject: string;
  body: string;
}) {
  const params = new URLSearchParams({
    subject,
    body,
  });

  return `mailto:${to}?${params.toString()}`;
}
