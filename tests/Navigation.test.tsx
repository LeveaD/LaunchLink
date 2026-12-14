import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../src/components/navigation/Header';

describe('Header & Mobile Navigation Accessibility', () => {
  it('opens mobile drawer, closes on Escape, and restores focus to trigger', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const trigger = screen.getByRole('button', { name: /Open menu/i });
    fireEvent.click(trigger);

    expect(screen.getByRole('dialog', { name: /Mobile navigation/i })).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('dialog', { name: /Mobile navigation/i })).not.toBeInTheDocument();
    expect(document.activeElement).toBe(trigger);
  });

  it('toggles Company dropdown and closes on Escape', () => {
    render(
      <MemoryRouter>
        <Header />
      </MemoryRouter>
    );

    const companyBtn = screen.getByRole('button', { name: /Company/i });
    fireEvent.click(companyBtn);
    expect(screen.getByRole('menu')).toBeInTheDocument();

    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('menu')).not.toBeInTheDocument();
  });
});

