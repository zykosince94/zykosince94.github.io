import { readFileSync } from 'fs';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { featuredProject, jobs, projects, readEmail, skills, socialLinks } from './content';

beforeEach(() => {
  localStorage.clear();
  document.documentElement.dataset.theme = 'dark';
});

const section = (name: string) => within(screen.getByRole('region', { name }));

test('shows skills, then career, then projects, then contact', () => {
  render(<App />);

  const headings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
  expect(headings).toEqual(['Skills', 'Career', 'Personal projects', 'Contact']);
});

test('lists every skill, job, project and contact link', () => {
  render(<App />);

  skills.forEach(({ title }) => expect(section('Skills').getByRole('heading', { name: title })).toBeInTheDocument());
  jobs.forEach(({ role }) => expect(section('Career').getByText(role)).toBeInTheDocument());
  socialLinks.forEach(({ label, href }) => {
    expect(section('Contact').getByRole('link', { name: new RegExp(`^${label}`) })).toHaveAttribute('href', href);
  });
  [featuredProject, ...projects].forEach(({ name }) => {
    expect(section('Personal projects').getByRole('heading', { name })).toBeInTheDocument();
  });
});

test('every menu entry points to a section that exists', () => {
  render(<App />);

  const links = within(screen.getByRole('navigation', { name: 'Main' })).getAllByRole('link');
  const targets = links.map((link) => link.getAttribute('href')!).filter((href) => href.startsWith('#'));
  expect(targets).toHaveLength(4);
  targets.forEach((target) => expect(document.querySelector(target)).toBeInTheDocument());
});

test('switches the theme and remembers it', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: 'Switch to light mode' }));
  expect(document.documentElement.dataset.theme).toBe('light');
  expect(localStorage.getItem('portfolio-theme')).toBe('light');

  fireEvent.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
  expect(document.documentElement.dataset.theme).toBe('dark');
});

test('opens the phone menu, and closes it with Escape or by choosing a section', () => {
  render(<App />);
  const button = screen.getByRole('button', { name: 'Menu' });

  fireEvent.click(button);
  expect(button).toHaveAttribute('aria-expanded', 'true');
  fireEvent.keyDown(window, { key: 'Escape' });
  expect(button).toHaveAttribute('aria-expanded', 'false');

  fireEvent.click(button);
  fireEvent.click(screen.getByRole('link', { name: 'Career' }));
  expect(button).toHaveAttribute('aria-expanded', 'false');
});

test('opens a picture at full size, and closes it again', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /^Bombslaught artwork.*open full size/ }));
  const dialog = screen.getByRole('dialog');
  expect(within(dialog).getByRole('img', { name: /^Bombslaught artwork/ })).toBeInTheDocument();

  fireEvent.click(within(dialog).getByRole('button', { name: 'Close' }));
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
});

test('opens the Decimated strip as a grid of its four pictures', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /^The award and the ceremony/ }));
  const grid = within(screen.getByRole('dialog')).getByRole('img', { name: /^The award and the ceremony/ });
  expect(grid.querySelectorAll('image')).toHaveLength(4);
});

// The game pages are plain files outside the app, so they carry their own copy of the text.
test.each([featuredProject, ...projects].filter(({ links }) => links?.[0].label === 'Play'))(
  'the page of $name has the same text as the main page',
  ({ text, award, links }) => {
    const page = new DOMParser().parseFromString(readFileSync(`public/${links![0].href}`, 'utf8'), 'text/html');
    const description = page.querySelector('.description')!.textContent!.replace(/\s+/g, ' ').trim();
    expect(description).toBe([text, award].filter(Boolean).join(' '));
  },
);

describe('copying the email address', () => {
  const withClipboard = async (writeText: jest.Mock) => {
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    const { container } = render(<App />);
    // The address must not be on the page until someone asks for it.
    expect(container.innerHTML).not.toContain(readEmail());
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: 'Copy email' }));
    });
  };

  test('copies it and says so', async () => {
    const writeText = jest.fn(() => Promise.resolve());
    await withClipboard(writeText);
    expect(writeText).toHaveBeenCalledWith(readEmail());
    expect(screen.getByRole('status')).toHaveTextContent(`Copied ${readEmail()}`);
  });

  test('shows it when the browser refuses to copy', async () => {
    await withClipboard(jest.fn(() => Promise.reject(new Error('denied'))));
    expect(screen.getByRole('status')).toHaveTextContent(readEmail());
    expect(screen.getByRole('status')).not.toHaveTextContent('Copied');
  });
});
