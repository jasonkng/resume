import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { RESUME } from './data/resume.data';

describe('Portfolio', () => {
  it('shows three concise projects, expandable by native controls', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toContain(RESUME.profile.name);
    expect(page.querySelectorAll('details').length).toBe(3);
    expect(page.querySelectorAll('details[open]').length).toBe(0);
    page.querySelector('summary')!.click();
    expect(page.querySelector('details')!.open).toBe(true);
    expect(page.querySelector('nav a')?.getAttribute('href')).toBe(
      'mailto:' + RESUME.profile.email,
    );
    expect(page.querySelectorAll('nav a').length).toBe(3);
  });

  it('shows a compact career timeline and keeps private documents out of links', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelectorAll('ol li').length).toBe(3);
    expect(page.querySelectorAll('.stack').length).toBe(3);
    expect(page.querySelector('[download]')).toBeNull();
    for (const a of page.querySelectorAll('a')) {
      expect(a.href).not.toMatch(/^(tel:)|\.(pdf|docx?|dotx)([?#]|$)/i);
    }
  });
});
