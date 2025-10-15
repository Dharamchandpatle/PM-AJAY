/**
 * Public Navbar Component
 * Navigation bar for public pages
 */

import { SafeLink } from '@/components/SafeLink';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useTranslation } from '@/hooks/useTranslation';
import { cn } from '@/lib/utils';
import { Languages, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useLocation } from 'react-router-dom';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const { language, setLanguage } = useLanguage();
  const location = useLocation();

  const navLinks = [
    { href: '/', label: t('home') },
    { href: '/about', label: t('about') },
    { href: '/features', label: t('features') },
    { href: '/process', label: t('howItWorks') },
    { href: '/contact', label: t('contact') },
  ];

  const isActive = (path: string) => location.pathname === path;

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <nav className="glass-card sticky top-0 z-50 mb-8">
      <div className="container mx-auto flex items-center justify-between py-4">
        {/* Logo */}
        <SafeLink to="/" className="flex items-center gap-3">
          <img src="https://pmajay.dosje.gov.in/public/latest/images/logo.png" alt="PM-AJAY Logo" className="h-10 w-10" />
          <span className="font-heading text-2xl font-bold text-foreground">PM-AJAY</span>
        </SafeLink>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <SafeLink
              key={link.href}
              to={link.href}
              className={cn(
                'text-sm font-medium transition-colors hover:text-primary',
                isActive(link.href) ? 'text-primary' : 'text-muted-foreground'
              )}
            >
              {link.label}
            </SafeLink>
          ))}
        </div>

        {/* Language Toggle & CTA Buttons */}
        <div className="hidden items-center gap-3 md:flex">
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="gap-2"
          >
            <Languages className="h-4 w-4" />
            {language === 'en' ? 'हिंदी' : 'English'}
          </Button>
          <SafeLink to="/login">
            <Button variant="ghost">{t('login')}</Button>
          </SafeLink>
          <SafeLink to="/register">
            <Button>{t('register')}</Button>
          </SafeLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-border py-4 md:hidden">
          <div className="container mx-auto flex flex-col gap-3">
            {navLinks.map((link) => (
              <SafeLink
                key={link.href}
                to={link.href}
                className={cn(
                  'rounded-lg px-4 py-2 text-sm font-medium transition-colors',
                  isActive(link.href)
                    ? 'bg-primary text-primary-foreground'
                    : 'hover:bg-secondary'
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </SafeLink>
            ))}
            <div className="mt-2 flex flex-col gap-2">
              <Button
                variant="ghost"
                onClick={toggleLanguage}
                className="w-full gap-2"
              >
                <Languages className="h-4 w-4" />
                {language === 'en' ? 'हिंदी में देखें' : 'View in English'}
              </Button>
              <SafeLink to="/login" onClick={() => setMobileMenuOpen(false)}>
                <Button variant="ghost" className="w-full">{t('login')}</Button>
              </SafeLink>
              <SafeLink to="/register" onClick={() => setMobileMenuOpen(false)}>
                <Button className="w-full">{t('register')}</Button>
              </SafeLink>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
