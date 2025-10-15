/**
 * Public Footer Component
 */

import { SafeLink } from '@/components/SafeLink';
import { useTranslation } from '@/hooks/useTranslation';
import { Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  const { t } = useTranslation();
  
  return (
    <footer className="glass-card mt-20">
      <div className="container mx-auto py-12">
        <div className="grid gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex items-center gap-3">
              <img src="https://pmajay.dosje.gov.in/public/latest/images/logo.png" alt="PM-AJAY Logo" className="h-8 w-8" />
              <span className="font-heading text-xl font-bold">PM-AJAY (GIA)</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Digital platform for transparent and efficient beneficiary identification
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 font-heading font-semibold">{t('quickLinks')}</h3>
            <ul className="space-y-2 text-sm">
              <li><SafeLink to="/" className="text-muted-foreground hover:text-primary">{t('home')}</SafeLink></li>
              <li><SafeLink to="/about" className="text-muted-foreground hover:text-primary">{t('about')}</SafeLink></li>
              <li><SafeLink to="/features" className="text-muted-foreground hover:text-primary">{t('features')}</SafeLink></li>
              <li><SafeLink to="/process" className="text-muted-foreground hover:text-primary">{t('howItWorks')}</SafeLink></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-4 font-heading font-semibold">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><span className="text-muted-foreground">Application Management</span></li>
              <li><span className="text-muted-foreground">Beneficiary Verification</span></li>
              <li><span className="text-muted-foreground">ML-based Eligibility</span></li>
              <li><span className="text-muted-foreground">Direct Benefit Transfer</span></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-4 font-heading font-semibold">{t('contactUs')}</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">support@pmajay.gov.in</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">1800-XXX-XXXX (Toll Free)</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground">New Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-center text-sm text-muted-foreground">
          <p>© 2024 PM-AJAY (GIA). {t('allRightsReserved')} | Government of India</p>
          <p className="mt-2 text-xs">
            This is a demonstration system. For integration with DigiLocker and Aadhaar eKYC, follow official Government policies.
          </p>
        </div>
      </div>
    </footer>
  );
}
