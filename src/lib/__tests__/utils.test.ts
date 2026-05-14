import { afterEach, describe, expect, it, vi } from 'vitest';
import { cn, getSectionScrollOffset, scrollToSection } from '../utils';

afterEach(() => {
  document.body.innerHTML = '';
  vi.clearAllMocks();
});

describe('cn utility function', () => {
  it('should merge class names correctly', () => {
    const result = cn('px-4 py-2', 'bg-blue-500');
    expect(result).toBe('px-4 py-2 bg-blue-500');
  });

  it('should handle conditional classes', () => {
    const isActive = true;
    const result = cn('base-class', isActive && 'active-class');
    expect(result).toBe('base-class active-class');
  });

  it('should handle Tailwind conflicts', () => {
    const result = cn('px-4', 'px-8');
    expect(result).toBe('px-8');
  });

  it('should handle undefined and null values', () => {
    const result = cn('base', undefined, null, 'other');
    expect(result).toBe('base other');
  });

  it('should handle arrays', () => {
    const result = cn(['class1', 'class2'], 'class3');
    expect(result).toBe('class1 class2 class3');
  });

  it('should calculate the section scroll offset from the system bar height', () => {
    const systemBar = document.createElement('div');
    systemBar.setAttribute('data-system-bar', 'true');
    Object.defineProperty(systemBar, 'offsetHeight', {
      configurable: true,
      value: 40,
    });
    document.body.appendChild(systemBar);

    expect(getSectionScrollOffset()).toBe(52);
  });

  it('should scroll to a section using a top-aligned offset', () => {
    const target = document.createElement('section');
    target.id = 'projects';
    target.getBoundingClientRect = vi.fn(() => ({
      top: 280,
      left: 0,
      width: 0,
      height: 0,
      right: 0,
      bottom: 0,
      x: 0,
      y: 280,
      toJSON: () => ({}),
    }));

    Object.defineProperty(window, 'scrollY', {
      configurable: true,
      value: 100,
    });

    document.body.appendChild(target);

    scrollToSection('projects');

    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 336,
      behavior: 'smooth',
    });
  });
});
