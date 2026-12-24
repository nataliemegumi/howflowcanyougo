import { cleanup, render, screen, within } from '@testing-library/react';
import axe from 'axe-core';
import { hydrateRoot } from 'react-dom/client';
import { act } from 'react';
import { afterEach, expect, test, vi } from 'vitest';
import { App } from './App';
import { about, classes, site, subbing, training } from './content';
import { render as renderToHtml } from './entry-server';

afterEach(cleanup);

test('shows the schedule, bio and training', () => {
  render(<App />);
  const expected = [
    ...classes.flatMap((c) => [c.name, c.when, c.where]),
    ...subbing.map((s) => s.where),
    about,
    ...training.map((t) => t.title),
    ...training.map((t) => t.details),
  ];
  for (const text of expected) expect(screen.getAllByText(text).length).toBeGreaterThan(0);
});

test('every menu link goes to a section on the page', () => {
  const { container } = render(<App />);
  const links = within(screen.getByRole('navigation')).getAllByRole('link');
  expect(links.length).toBeGreaterThan(0);
  for (const link of links) {
    expect(container.querySelector(link.getAttribute('href')!)).not.toBeNull();
  }
});

test('links to Instagram, YouTube and Spotify', () => {
  render(<App />);
  const href = (name: string) => screen.getByRole('link', { name }).getAttribute('href');
  expect(href('Follow on Instagram')).toBe(site.instagram.url);
  expect(href('Follow on YouTube')).toBe(site.youtube.url);
  expect(href('Listen on Spotify')).toBe(site.spotify.url);
});

test('has no accessibility problems that axe can detect', async () => {
  const { container } = render(<App />);
  // Color contrast needs a real browser, so axe can't check it here.
  const results = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } });
  expect(results.violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test('the prebuilt HTML matches what React renders in the browser', async () => {
  const root = document.createElement('div');
  root.innerHTML = renderToHtml();
  const onRecoverableError = vi.fn();
  const app = await act(async () => hydrateRoot(root, <App />, { onRecoverableError }));
  expect(onRecoverableError).not.toHaveBeenCalled();
  await act(async () => app.unmount());
});
