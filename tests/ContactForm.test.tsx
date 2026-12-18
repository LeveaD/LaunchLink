import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import ContactPage from '../src/pages/ContactPage';
import { buildWhatsAppEnquiryUrl, submitEnquiry } from '../src/services/enquiryService';

function renderContact() {
  return render(
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <MemoryRouter>
          <ContactPage />
        </MemoryRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}

describe('Contact Form Validation & Submission', () => {
  it('shows validation error on empty submission', async () => {
    renderContact();
    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        /Please enter your name and a valid business email/i
      );
    });
  });

  it('builds direct WhatsApp enquiry URL for +91 7395 984 231 and sends on submit', async () => {
    const openMock = vi.spyOn(window, 'open').mockImplementation(() => ({}) as Window);
    const url = buildWhatsAppEnquiryUrl({
      enquiryPath: 'business-problem',
      name: 'Aarav',
      businessEmail: 'aarav@company.com',
      description: 'Need workflow digitization',
      businessName: 'Apex Precision',
    });
    expect(url).toContain('https://wa.me/917395984231?text=');
    expect(decodeURIComponent(url)).toContain('Aarav');
    expect(decodeURIComponent(url)).toContain('Apex Precision');

    renderContact();
    fireEvent.change(screen.getByLabelText(/Name \*/i), { target: { value: 'Aarav' } });
    fireEvent.change(screen.getByLabelText(/Business Email \*/i), { target: { value: 'aarav@company.com' } });
    fireEvent.change(screen.getByLabelText(/Enquiry Summary \*/i), { target: { value: 'Need workflow automation' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry/i }));

    await waitFor(() => {
      expect(screen.getByText(/Enquiry Ready on WhatsApp/i)).toBeInTheDocument();
      const waLink = screen.getByRole('link', { name: /Send on WhatsApp/i });
      expect(waLink).toHaveAttribute('href', expect.stringContaining('https://wa.me/917395984231?text='));
    });

    openMock.mockRestore();
  });

  it('shows validation error on invalid email', async () => {
    renderContact();
    fireEvent.change(screen.getByLabelText(/Name \*/i), { target: { value: 'Aarav' } });
    fireEvent.change(screen.getByLabelText(/Business Email \*/i), { target: { value: 'invalid-email' } });
    fireEvent.click(screen.getByRole('button', { name: /Send Enquiry/i }));
    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(/valid business email/i);
    });
  });

  it('handles missing endpoint honestly in submitEnquiry', async () => {
    const res = await submitEnquiry(
      {
        enquiryPath: 'business-problem',
        name: 'Aarav',
        businessEmail: 'aarav@company.com',
        description: 'Need workflow digitization',
      },
      ''
    );
    expect(res.ok).toBe(false);
    expect(res.message).toMatch(/not yet configured/i);
  });

  it('handles successful delivery when endpoint returns 200', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(JSON.stringify({ ok: true }), { status: 200 })
    );
    const res = await submitEnquiry(
      {
        enquiryPath: 'software-development',
        name: 'Aarav',
        businessEmail: 'aarav@company.com',
        description: 'Custom portal',
      },
      'https://formspree.io/f/test'
    );
    expect(res.ok).toBe(true);
    fetchMock.mockRestore();
  });

  it('handles server rejection and network failure', async () => {
    const rejectMock = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response('Bad Request', { status: 400 })
    );
    const res400 = await submitEnquiry(
      {
        enquiryPath: 'general',
        name: 'Aarav',
        businessEmail: 'aarav@company.com',
        description: 'Hello',
      },
      'https://formspree.io/f/test'
    );
    expect(res400.ok).toBe(false);
    rejectMock.mockRestore();

    const netMock = vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new Error('Network down'));
    const resNet = await submitEnquiry(
      {
        enquiryPath: 'general',
        name: 'Aarav',
        businessEmail: 'aarav@company.com',
        description: 'Hello',
      },
      'https://formspree.io/f/test'
    );
    expect(resNet.ok).toBe(false);
    expect(resNet.message).toMatch(/Network error/i);
    netMock.mockRestore();
  });
});

