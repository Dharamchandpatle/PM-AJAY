/**
 * Home Page - Hero section with GSAP animations
 */

import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/GlassCard';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { useTranslation } from '@/hooks/useTranslation';
import { gsap } from 'gsap';
import { Award, CheckCircle, TrendingUp, Users, Zap } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t } = useTranslation();
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP hero animations
    const tl = gsap.timeline();
    
    tl.fromTo(
      titleRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
    .fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.4'
    )
    .fromTo(
      ctaRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
      '-=0.3'
    );
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <section
          ref={heroRef}
          className="relative mb-20 min-h-[600px] overflow-hidden rounded-3xl p-8 md:p-16"
          style={{
            background: `
              linear-gradient(90deg, rgba(27, 116, 49, 0.8) 0%, rgba(247, 181, 0, 0.8) 50%, rgba(242, 127, 12, 0.8) 100%),
              url('https://chandaulisamachar.com/static/c1e/client/88752/uploaded/94bb24e8b26a7ceac940084aa3d88b6d.jpg')
            `,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            backgroundBlendMode: 'overlay'
          }}
        >
          {/* Strong blurred layer + semi-opaque overlay for text legibility */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: `url('https://chandaulisamachar.com/static/c1e/client/88752/uploaded/94bb24e8b26a7ceac940084aa3d88b6d.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
              filter: 'blur(6px) brightness(0.5) contrast(1.1)'
            }}
          ></div>

          {/* Dark overlay to increase opacity behind text */}
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="relative z-10 mx-auto max-w-4xl text-center text-white">
            <h1
              ref={titleRef}
              className="mb-6 font-heading text-5xl font-bold leading-tight md:text-6xl lg:text-7xl vastory-heading"
            >
              {t('heroTitle')}
            </h1>
            <p
              ref={subtitleRef}
              className="mb-8 text-xl text-white/90 md:text-2xl"
            >
              {t('heroSubtitle')}
            </p>
            <div ref={ctaRef} className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/register">
                <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                  {t('getStarted')}
                </Button>
              </Link>
              <Link to="/features">
                <Button size="lg" variant="outline" className=" text-white hover:bg-white/10">
                  {t('learnMore')}
                </Button>
              </Link>
            </div>
          </div>

          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute right-0 top-0 h-64 w-64 animate-pulse rounded-full bg-white blur-3xl"></div>
            <div className="absolute bottom-0 left-0 h-96 w-96 animate-pulse rounded-full bg-white blur-3xl"></div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-20">
          <div className="grid gap-6 md:grid-cols-4">
            <GlassCard className="text-center">
              <Users className="mx-auto mb-3 h-10 w-10 text-primary" />
              <h3 className="mb-1 font-heading text-3xl font-bold">10K+</h3>
              <p className="text-sm text-muted-foreground">{t('beneficiariesRegistered')}</p>
            </GlassCard>
            <GlassCard className="text-center">
              <CheckCircle className="mx-auto mb-3 h-10 w-10 text-success" />
              <h3 className="mb-1 font-heading text-3xl font-bold">8.5K+</h3>
              <p className="text-sm text-muted-foreground">{t('applicationsApproved')}</p>
            </GlassCard>
            <GlassCard className="text-center">
              <TrendingUp className="mx-auto mb-3 h-10 w-10 text-accent" />
              <h3 className="mb-1 font-heading text-3xl font-bold">₹125Cr</h3>
              <p className="text-sm text-muted-foreground">{t('fundsDisbursed')}</p>
            </GlassCard>
            <GlassCard className="text-center">
              <Award className="mx-auto mb-3 h-10 w-10 text-primary" />
              <h3 className="mb-1 font-heading text-3xl font-bold">95%</h3>
              <p className="text-sm text-muted-foreground">{t('satisfactionRate')}</p>
            </GlassCard>
          </div>
        </section>

        {/* Key Features Preview */}
        <section className="mb-20">
          <div className="mb-12 text-center">
            <h2 className="mb-4 font-heading text-4xl font-bold">{t('whyChoose')}</h2>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              {t('whyChooseDesc')}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <GlassCard hover>
              <div className="mb-4 flex items-center gap-3">
                <img src="https://pmajay.dosje.gov.in/public/latest/images/logo.png" alt="PM-AJAY Logo" className="h-12 w-12" />
              </div>
              <h3 className="mb-3 font-heading text-xl font-semibold">{t('secureTransparent')}</h3>
              <p className="text-muted-foreground">
                {t('secureTransparentDesc')}
              </p>
            </GlassCard>

            <GlassCard hover>
              <Zap className="mb-4 h-12 w-12 text-accent" />
              <h3 className="mb-3 font-heading text-xl font-semibold">{t('aiPoweredEligibility')}</h3>
              <p className="text-muted-foreground">
                {t('aiPoweredEligibilityDesc')}
              </p>
            </GlassCard>

            <GlassCard hover>
              <Users className="mb-4 h-12 w-12 text-success" />
              <h3 className="mb-3 font-heading text-xl font-semibold">{t('directBenefitTransfer')}</h3>
              <p className="text-muted-foreground">
                {t('directBenefitTransferDesc')}
              </p>
            </GlassCard>
          </div>
        </section>

        {/* CTA Section */}
        <section className="mb-20">
          <GlassCard className="text-center">
            <h2 className="mb-4 font-heading text-3xl font-bold">{t('readyToGetStarted')}</h2>
            <p className="mb-6 text-lg text-muted-foreground">
              {t('readyToGetStartedDesc')}
            </p>
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Link to="/register">
                <Button size="lg">{t('registerNow')}</Button>
              </Link>
              <Link to="/contact">
                <Button size="lg" variant="outline">{t('contactSupport')}</Button>
              </Link>
            </div>
          </GlassCard>
        </section>
      </div>

      <Footer />
    </div>
  );
}
