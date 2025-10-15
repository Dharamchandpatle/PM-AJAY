/**
 * Process (How It Works) Page with Timeline
 */

import { useEffect, useRef } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/GlassCard';
import { FileText, CheckCircle, CreditCard, CheckCheck } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function Process() {
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const steps = timelineRef.current?.querySelectorAll('.timeline-step');
    if (!steps) return;

    steps.forEach((step, index) => {
      gsap.fromTo(
        step,
        { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          scrollTrigger: {
            trigger: step,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    });
  }, []);

  const steps = [
    {
      icon: FileText,
      title: 'Submit Application',
      description: 'Citizens submit applications online with required documents via DigiLocker or manual upload',
      details: [
        'Fill application form with personal details',
        'Upload supporting documents',
        'Provide Aadhaar for verification',
        'Submit for processing',
      ],
      color: 'text-primary',
    },
    {
      icon: CheckCircle,
      title: 'AI Eligibility Check',
      description: 'ML algorithms analyze application data to generate eligibility score and assign to field officers',
      details: [
        'Automated data validation',
        'ML-based eligibility scoring',
        'SHAP explainability analysis',
        'Assignment to field officer',
      ],
      color: 'text-accent',
    },
    {
      icon: CheckCheck,
      title: 'Field Verification',
      description: 'Field officers conduct physical verification and geo-tag beneficiary location',
      details: [
        'Physical document verification',
        'Beneficiary interview',
        'Geo-location tagging',
        'Approve or request corrections',
      ],
      color: 'text-success',
    },
    {
      icon: CreditCard,
      title: 'Disbursement',
      description: 'Approved applications trigger Direct Benefit Transfer to beneficiary bank accounts',
      details: [
        'Admin final approval',
        'DBT payment initiation',
        'Real-time transaction tracking',
        'SMS/email confirmation to beneficiary',
      ],
      color: 'text-primary',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-5xl font-bold">How It Works</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            A streamlined 4-step process from application to disbursement
          </p>
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative mb-16">
          {/* Center line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-1 -translate-x-1/2 bg-gradient-to-b from-primary via-accent to-success md:block"></div>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`timeline-step flex flex-col gap-8 md:flex-row ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <GlassCard hover className="h-full">
                    <div className="mb-4 flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                        <step.icon className={`h-6 w-6 ${step.color}`} />
                      </div>
                      <div>
                        <span className="text-sm font-medium text-muted-foreground">Step {index + 1}</span>
                        <h3 className="font-heading text-2xl font-semibold">{step.title}</h3>
                      </div>
                    </div>
                    <p className="mb-4 text-muted-foreground">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, i) => (
                        <li key={i} className="flex items-start gap-2 text-sm">
                          <span className={`mt-0.5 h-1.5 w-1.5 rounded-full ${step.color}`}></span>
                          <span className="text-muted-foreground">{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </GlassCard>
                </div>

                {/* Center dot (visible on desktop) */}
                <div className="hidden md:block">
                  <div className={`h-8 w-8 rounded-full border-4 border-background ${step.color.replace('text-', 'bg-')}`}></div>
                </div>

                {/* Spacer */}
                <div className="flex-1"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <div className="mb-16 grid gap-6 md:grid-cols-2">
          <GlassCard>
            <h3 className="mb-3 font-heading text-xl font-semibold">Average Processing Time</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Application submission: Instant</p>
              <p>• AI eligibility check: 1-2 hours</p>
              <p>• Field verification: 3-5 days</p>
              <p>• Disbursement: 1-2 days after approval</p>
              <p className="pt-2 font-medium text-primary">Total: 5-7 days on average</p>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="mb-3 font-heading text-xl font-semibold">Transparency Features</h3>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• Real-time status tracking at every step</p>
              <p>• SMS/email notifications for updates</p>
              <p>• Complete audit trail with timestamps</p>
              <p>• Grievance redressal mechanism</p>
              <p className="pt-2 font-medium text-success">Full visibility throughout the process</p>
            </div>
          </GlassCard>
        </div>
      </div>

      <Footer />
    </div>
  );
}
