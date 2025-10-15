/**
 * Features Page
 */

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/GlassCard';
import {
  Smartphone,
  Brain,
  Shield,
  Zap,
  Globe,
  FileCheck,
  CreditCard,
  BarChart3,
  Bell,
  Users,
  Lock,
  Cloud,
} from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: Smartphone,
      title: 'Mobile-First Design',
      description: 'Responsive interface accessible on any device with offline capability for remote areas',
      color: 'text-primary',
    },
    {
      icon: Brain,
      title: 'AI-Powered Eligibility',
      description: 'Machine learning algorithms provide accurate eligibility scoring with explainable SHAP-like analysis',
      color: 'text-accent',
    },
    {
      icon: Shield,
      title: 'DigiLocker Integration',
      description: 'Secure document verification through official DigiLocker API integration (simulated in demo)',
      color: 'text-success',
    },
    {
      icon: Zap,
      title: 'Real-Time Processing',
      description: 'Instant application status updates with automated workflow management',
      color: 'text-primary',
    },
    {
      icon: Globe,
      title: 'Multilingual Support',
      description: 'Available in 12+ Indian languages ensuring accessibility for all citizens',
      color: 'text-accent',
    },
    {
      icon: FileCheck,
      title: 'Field Verification',
      description: 'Mobile app for field officers with geo-tagging and offline data collection',
      color: 'text-success',
    },
    {
      icon: CreditCard,
      title: 'Direct Benefit Transfer',
      description: 'Seamless integration with DBT system for direct fund disbursement to beneficiary accounts',
      color: 'text-primary',
    },
    {
      icon: BarChart3,
      title: 'Advanced Analytics',
      description: 'Comprehensive dashboards with insights for policy makers and administrators',
      color: 'text-accent',
    },
    {
      icon: Bell,
      title: 'Smart Notifications',
      description: 'Multi-channel notifications via SMS, email, and push notifications',
      color: 'text-success',
    },
    {
      icon: Users,
      title: 'Role-Based Access',
      description: 'Secure access controls for citizens, field officers, and administrators',
      color: 'text-primary',
    },
    {
      icon: Lock,
      title: 'Aadhaar eKYC',
      description: 'One-click identity verification through Aadhaar authentication (compliant with UIDAI guidelines)',
      color: 'text-accent',
    },
    {
      icon: Cloud,
      title: 'Cloud Infrastructure',
      description: 'Scalable cloud architecture with 99.9% uptime and automatic backups',
      color: 'text-success',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-5xl font-bold">Platform Features</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Comprehensive digital solution powered by cutting-edge technology
          </p>
        </div>

        <div className="mb-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <GlassCard key={index} hover className="transition-all duration-300">
              <feature.icon className={`mb-4 h-10 w-10 ${feature.color}`} />
              <h3 className="mb-3 font-heading text-xl font-semibold">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </GlassCard>
          ))}
        </div>

        {/* Integration Notice */}
        <div className="mb-16">
          <GlassCard className="border-l-4 border-accent bg-accent/5">
            <h3 className="mb-3 font-heading text-xl font-semibold">Integration Notice</h3>
            <p className="text-muted-foreground">
              This demonstration system simulates DigiLocker and Aadhaar eKYC integrations. 
              Production deployment requires official registration and compliance with:
            </p>
            <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
              <li>• UIDAI guidelines for Aadhaar authentication</li>
              <li>• DigiLocker API terms and conditions</li>
              <li>• Government data protection regulations</li>
              <li>• Information Technology Act, 2000</li>
            </ul>
          </GlassCard>
        </div>
      </div>

      <Footer />
    </div>
  );
}
