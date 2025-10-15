/**
 * Contact Page with Form
 */

import { useState } from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Client-side validation
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    toast.success('Message sent successfully! We\'ll get back to you soon.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="container mx-auto px-4">
        <div className="mb-12 text-center">
          <h1 className="mb-4 font-heading text-5xl font-bold">Contact Us</h1>
          <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
            Have questions? We're here to help you navigate the system
          </p>
        </div>

        <div className="mb-16 grid gap-8 lg:grid-cols-3">
          {/* Contact Form */}
          <div className="lg:col-span-2">
            <GlassCard>
              <h2 className="mb-6 font-heading text-2xl font-semibold">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Brief subject"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    rows={6}
                    required
                  />
                </div>

                <Button type="submit" disabled={submitting} className="w-full">
                  {submitting ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </GlassCard>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <GlassCard>
              <Mail className="mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-heading text-lg font-semibold">Email</h3>
              <p className="text-sm text-muted-foreground">support@pmajay.gov.in</p>
              <p className="text-sm text-muted-foreground">info@pmajay.gov.in</p>
            </GlassCard>

            <GlassCard>
              <Phone className="mb-3 h-8 w-8 text-accent" />
              <h3 className="mb-2 font-heading text-lg font-semibold">Phone</h3>
              <p className="text-sm text-muted-foreground">1800-XXX-XXXX (Toll Free)</p>
              <p className="text-sm text-muted-foreground">Mon-Fri: 9:00 AM - 6:00 PM IST</p>
            </GlassCard>

            <GlassCard>
              <MapPin className="mb-3 h-8 w-8 text-success" />
              <h3 className="mb-2 font-heading text-lg font-semibold">Address</h3>
              <p className="text-sm text-muted-foreground">
                Ministry of Rural Development<br />
                Krishi Bhavan, New Delhi<br />
                India - 110001
              </p>
            </GlassCard>

            <GlassCard>
              <Clock className="mb-3 h-8 w-8 text-primary" />
              <h3 className="mb-2 font-heading text-lg font-semibold">Office Hours</h3>
              <p className="text-sm text-muted-foreground">Monday - Friday: 9:00 AM - 6:00 PM</p>
              <p className="text-sm text-muted-foreground">Saturday: 9:00 AM - 1:00 PM</p>
              <p className="text-sm text-muted-foreground">Sunday: Closed</p>
            </GlassCard>
          </div>
        </div>

        {/* FAQ Notice */}
        <div className="mb-16">
          <GlassCard className="text-center">
            <h3 className="mb-3 font-heading text-xl font-semibold">Before You Contact</h3>
            <p className="text-muted-foreground">
              Check our Help Center for instant answers to common questions about applications, 
              verification process, and payment status.
            </p>
          </GlassCard>
        </div>
      </div>

      <Footer />
    </div>
  );
}
