import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { PortfolioApp } from '../App';
import { portfolioConfig } from '../data/portfolio';
import type { PortfolioConfig } from '../types/portfolio';
import {
  decodeConfigFromHash,
  encodeConfigToShareUrl,
} from '../utils/shareConfig';

describe('Student Portfolio Template', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.classList.remove('light', 'dark');
  });

  it('defaults to dark theme and persists theme toggles in localStorage', () => {
    render(<PortfolioApp />);

    expect(document.documentElement).toHaveClass('dark');

    const toggleButton = screen.getByRole('button', {
      name: /switch to light theme/i,
    });
    fireEvent.click(toggleButton);

    expect(document.documentElement).toHaveClass('light');
    expect(localStorage.getItem('student-portfolio-theme')).toBe('light');

    const backToDark = screen.getByRole('button', {
      name: /switch to dark theme/i,
    });
    fireEvent.click(backToDark);

    expect(document.documentElement).toHaveClass('dark');
    expect(localStorage.getItem('student-portfolio-theme')).toBe('dark');
  });

  it('renders all primary navigation links and mobile menu toggle', () => {
    render(<PortfolioApp />);

    const expectedLabels = [
      'Home',
      'About',
      'Skills',
      'Projects',
      'Achievements',
      'Certifications',
      'Contact',
    ];

    for (const label of expectedLabels) {
      expect(screen.getAllByRole('link', { name: label }).length).toBeGreaterThan(0);
    }

    const menuButton = screen.getByRole('button', {
      name: /open navigation menu/i,
    });
    fireEvent.click(menuButton);
    expect(
      screen.getByRole('navigation', { name: /mobile navigation/i })
    ).toBeInTheDocument();
  });

  it('filters projects by category and shows empty state for categories with no projects', () => {
    render(<PortfolioApp />);

    expect(
      screen.getByText('Sample Project 01 — Web Application')
    ).toBeInTheDocument();
    expect(
      screen.getByText('Sample Project 02 — AI / ML Experiment')
    ).toBeInTheDocument();

    const aiTab = screen.getByRole('tab', { name: /AI \/ ML/i });
    fireEvent.click(aiTab);

    expect(
      screen.queryByText('Sample Project 01 — Web Application')
    ).not.toBeInTheDocument();
    expect(
      screen.getByText('Sample Project 02 — AI / ML Experiment')
    ).toBeInTheDocument();

    const engineeringTab = screen.getByRole('tab', { name: /Engineering/i });
    fireEvent.click(engineeringTab);

    expect(
      screen.getByText(/No projects in "Engineering"/i)
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Show All Projects/i }));
    expect(
      screen.getByText('Sample Project 01 — Web Application')
    ).toBeInTheDocument();
  });

  it('displays empty states gracefully when optional sections are unconfigured', () => {
    render(<PortfolioApp />);

    expect(screen.getByText(/Add your technical skills/i)).toBeInTheDocument();
    expect(
      screen.getByText(/No experience or achievements added yet/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/No certifications added yet/i)
    ).toBeInTheDocument();
    expect(
      screen.getByText(/Email address not configured yet/i)
    ).toBeInTheDocument();
  });

  it('shows setup guidance when resume is not configured and renders a download link when configured', () => {
    const { unmount } = render(<PortfolioApp />);

    const resumeButtons = screen.getAllByRole('button', {
      name: /Download Resume|Resume/i,
    });
    fireEvent.click(resumeButtons[0]);
    expect(screen.getByText(/Resume not configured yet/i)).toBeInTheDocument();

    unmount();

    const customConfig: PortfolioConfig = {
      ...portfolioConfig,
      resume: {
        fileUrl: '/resume.pdf',
        fileName: 'Test_Resume.pdf',
      },
    };

    render(<PortfolioApp config={customConfig} />);
    const downloadLinks = screen.getAllByRole('link', {
      name: /Download Resume|Resume/i,
    });
    expect(downloadLinks[0]).toHaveAttribute(
      'href',
      `${import.meta.env.BASE_URL}resume.pdf`
    );
    expect(downloadLinks[0]).toHaveAttribute('download', 'Test_Resume.pdf');
  });

  it('renders custom populated config and copies email to clipboard', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, {
      clipboard: { writeText },
    });

    const populatedConfig: PortfolioConfig = {
      ...portfolioConfig,
      personal: {
        ...portfolioConfig.personal,
        fullName: 'Taylor Student',
        location: 'City, Country',
      },
      education: {
        degree: 'B.S. in Computer Science',
        department: 'Computer Science',
        college: 'State University',
        graduationYear: '2027',
        cgpa: '3.9 / 4.0',
      },
      skills: [
        {
          id: 'lang',
          category: 'Programming Languages',
          items: ['TypeScript', 'Python'],
        },
      ],
      achievements: [
        {
          id: 'ach-1',
          title: 'Campus Hackathon Winner',
          organization: 'Tech Society',
          description: 'Built an open-source campus map tool.',
          date: 'Nov 2025',
          category: 'Hackathon',
        },
      ],
      certifications: [
        {
          id: 'cert-1',
          title: 'Web Accessibility Specialist',
          issuer: 'Open Standards Org',
          date: 'Jan 2026',
          credentialUrl: 'https://example.com/cert',
        },
      ],
      contact: {
        ...portfolioConfig.contact,
        email: 'student@example.com',
      },
    };

    render(<PortfolioApp config={populatedConfig} />);

    expect(screen.getByText('B.S. in Computer Science')).toBeInTheDocument();
    expect(screen.getAllByText('TypeScript').length).toBeGreaterThanOrEqual(1);
    expect(screen.getByText('Campus Hackathon Winner')).toBeInTheDocument();
    expect(screen.getByText('Web Accessibility Specialist')).toBeInTheDocument();

    const copyButton = screen.getByRole('button', { name: /Copy Email/i });
    fireEvent.click(copyButton);

    expect(await screen.findByText('Copied!')).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith('student@example.com');
  });

  it('lets a student enter their details directly in the browser via Customize drawer', () => {
    render(<PortfolioApp />);

    const customizeBtn = screen.getByRole('button', { name: /Customize/i });
    fireEvent.click(customizeBtn);

    expect(
      screen.getByRole('dialog', { name: /Customize Portfolio/i })
    ).toBeInTheDocument();

    const fullNameInput = screen.getByLabelText(/Full Name/i);
    fireEvent.change(fullNameInput, { target: { value: 'Jordan Student' } });

    expect(screen.getAllByText(/Jordan Student/i).length).toBeGreaterThan(0);

    fireEvent.click(screen.getByRole('button', { name: /^Education$/i }));
    fireEvent.change(screen.getByLabelText(/^Degree$/i), {
      target: { value: 'B.Tech in Computer Science' },
    });

    expect(screen.getByText('B.Tech in Computer Science')).toBeInTheDocument();
    expect(
      localStorage.getItem('student-portfolio-custom-config')
    ).toContain('Jordan Student');
  });

  it('opens customizer directly to Skills tab from section CTA and round-trips share URL', () => {
    render(<PortfolioApp />);

    fireEvent.click(screen.getByRole('button', { name: /\+ Add Your Skills/i }));
    expect(
      screen.getByRole('dialog', { name: /Customize Portfolio/i })
    ).toBeInTheDocument();

    const skillInput = screen.getByLabelText(
      /Add skill to Programming Languages/i
    );
    fireEvent.change(skillInput, { target: { value: 'Rust' } });
    fireEvent.keyDown(skillInput, { key: 'Enter', code: 'Enter' });

    expect(screen.getAllByText('Rust').length).toBeGreaterThan(0);

    const { url } = encodeConfigToShareUrl({
      ...portfolioConfig,
      personal: { ...portfolioConfig.personal, fullName: 'Sam Creator' },
    });
    const hash = `#${url.split('#')[1]}`;
    const decoded = decodeConfigFromHash(hash, portfolioConfig);
    expect(decoded?.personal.fullName).toBe('Sam Creator');
  });
});
