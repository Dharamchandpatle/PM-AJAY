
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useCitizenAuth } from '@/hooks/useCitizenAuth';
import { MessageSquare, Send } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

const Feedback: React.FC = () => {
  const { citizen } = useCitizenAuth();
  const [formData, setFormData] = useState({
    name: citizen?.name || '',
    email: citizen?.email || '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    setTimeout(() => {
      toast.success('Thank you for your feedback! We appreciate your input.');
      setFormData({
        name: citizen?.name || '',
        email: citizen?.email || '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">Feedback</h1>
        <p className="text-gray-600 mt-2">Share your thoughts and help us improve the PM-AJAY platform</p>
      </div>

      <div className="max-w-2xl mx-auto">
        <Card className="bg-white rounded-xl shadow-md border border-gray-100">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-[#1B7431] p-2 rounded-lg">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">Submit Your Feedback</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name" className="text-sm font-medium text-gray-700">
                    Name *
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                    required
                    className="border-gray-300 focus:border-[#1B7431] focus:ring-[#1B7431]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                    Email *
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email address"
                    required
                    className="border-gray-300 focus:border-[#1B7431] focus:ring-[#1B7431]"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-medium text-gray-700">
                  Message *
                </Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Please share your feedback, suggestions, or report any issues..."
                  rows={6}
                  required
                  className="border-gray-300 focus:border-[#1B7431] focus:ring-[#1B7431] resize-none"
                />
              </div>

              <div className="flex justify-end">
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-[#1B7431] hover:bg-[#0f4a1f] text-white px-6 py-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Submit Feedback
                    </>
                  )}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Feedback Guidelines */}
        <Card className="bg-blue-50 rounded-xl shadow-md border border-blue-200 mt-6">
          <CardContent className="p-6">
            <h3 className="text-lg font-semibold text-blue-900 mb-3">Feedback Guidelines</h3>
            <ul className="text-sm text-blue-800 space-y-2">
              <li>• Be specific about your experience or suggestions</li>
              <li>• Include details about any issues you encountered</li>
              <li>• Mention the specific feature or page you're referring to</li>
              <li>• Your feedback helps us improve the platform for all citizens</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Feedback;
