/**
 * About Page
 */

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/GlassCard';
import { Target, Eye, Award, Users } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';

export default function About() {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-5xl font-bold">{t('aboutTitle')}</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            {t('aboutSubtitle')}
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <GlassCard>
            <Target className="mb-4 h-12 w-12 text-primary" />
            <h2 className="mb-3 font-heading text-2xl font-semibold">{t('ourMission')}</h2>
            <p className="text-muted-foreground">
              {t('ourMissionDesc')}
            </p>
          </GlassCard>

          <GlassCard>
            <Eye className="mb-4 h-12 w-12 text-accent" />
            <h2 className="mb-3 font-heading text-2xl font-semibold">{t('ourVision')}</h2>
            <p className="text-muted-foreground">
              {t('ourVisionDesc')}
            </p>
          </GlassCard>
        </div>

        {/* Key Principles */}
        <div className="mb-16">
          <h2 className="mb-8 text-center font-heading text-3xl font-bold">{t('keyPrinciples')}</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <GlassCard hover>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <span className="font-heading text-xl font-bold text-primary">1</span>
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold">{t('transparency')}</h3>
              <p className="text-muted-foreground">
                {t('transparencyDesc')}
              </p>
            </GlassCard>

            <GlassCard hover>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-accent/10">
                <span className="font-heading text-xl font-bold text-accent">2</span>
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold">{t('efficiency')}</h3>
              <p className="text-muted-foreground">
                {t('efficiencyDesc')}
              </p>
            </GlassCard>

            <GlassCard hover>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                <span className="font-heading text-xl font-bold text-success">3</span>
              </div>
              <h3 className="mb-2 font-heading text-xl font-semibold">{t('inclusivity')}</h3>
              <p className="text-muted-foreground">
                {t('inclusivityDesc')}
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Technology Stack */}
        <div className="mb-16">
          <GlassCard>
            <h2 className="mb-6 text-center font-heading text-3xl font-bold">{t('technologyStack')}</h2>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-heading text-lg font-semibold text-primary">{t('frontend')}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• React 18 with TypeScript</li>
                  <li>• Tailwind CSS for modern UI</li>
                  <li>• GSAP & Framer Motion animations</li>
                  <li>• Progressive Web App (PWA) support</li>
                </ul>
              </div>
              <div>
                <h3 className="mb-3 font-heading text-lg font-semibold text-primary">{t('backendIntegration')}</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• DigiLocker integration for documents</li>
                  <li>• Aadhaar eKYC authentication</li>
                  <li>• ML-based eligibility scoring</li>
                  <li>• DBT (Direct Benefit Transfer) APIs</li>
                </ul>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Team Section */}
        <div className="mb-16 text-center">
          <Users className="mx-auto mb-4 h-16 w-16 text-primary" />
          <h2 className="mb-4 font-heading text-3xl font-bold">{t('builtForPeople')}</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            {t('builtForPeopleDesc')}
          </p>
        </div>

        {/* Compliance Notice */}
        <div className="mb-16">
          <GlassCard className="border-l-4 border-accent">
            <Award className="mb-3 h-8 w-8 text-accent" />
            <h3 className="mb-2 font-heading text-lg font-semibold">{t('complianceSecurity')}</h3>
            <p className="text-sm text-muted-foreground">
              {t('complianceSecurityDesc')}
            </p>
          </GlassCard>
        </div>
      </div>

      <Footer />
    </div>
  );
}
