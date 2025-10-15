import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useDashboard } from '@/contexts/DashboardContext';
import { mockSchemes } from '@/data/mockSchemes';
import { useCitizenAuth } from '@/hooks/useCitizenAuth';
import { CheckCircle } from 'lucide-react';
import React, { useState } from 'react';
import { toast } from 'sonner';

const EligibleSchemes: React.FC = () => {
  const { citizen } = useCitizenAuth();
  const { addApplication, applications } = useDashboard();
  const [applyingSchemes, setApplyingSchemes] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const handleApplyToScheme = async (schemeId: string) => {
    // Allow applying even without login for demo purposes
    setApplyingSchemes(prev => new Set(prev).add(schemeId));
    setIsLoading(true);

    try {
      const scheme = mockSchemes.find(s => s.id === schemeId);
      if (!scheme) {
        toast.error('Scheme not found.');
        return;
      }

      // Check if already applied (use mock citizen ID if not logged in)
      const mockCitizenId = citizen?.id || 'mock-citizen-123';
      const existingApplication = applications.some(app =>
        app.citizenId === mockCitizenId && app.schemeId === schemeId
      );
      if (existingApplication) {
        toast.error('You have already applied for this scheme.');
        return;
      }

      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      addApplication({
        citizenId: mockCitizenId,
        citizenName: citizen?.name || 'Demo User',
        schemeId: scheme.id,
        schemeName: scheme.title,
        status: 'pending',
        assignedOfficer: undefined,
        sabhaApproval: false,
        documents: [],
      });

      toast.success(`Successfully applied for ${scheme.title}! Your application is now under review.`, {
        description: "You will receive updates on your application status via notifications."
      });

    } catch (error) {
      console.error('Error applying to scheme:', error);
      toast.error('Failed to submit application. Please try again later.');
    } finally {
      setApplyingSchemes(prev => {
        const newSet = new Set(prev);
        newSet.delete(schemeId);
        return newSet;
      });
      setIsLoading(false);
    }
  };

  // Filter schemes based on status and category
  const filteredSchemes = mockSchemes.filter(scheme => {
    const statusMatch = statusFilter === 'all' || scheme.status === statusFilter;
    const categoryMatch = categoryFilter === 'all' || scheme.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  return (
    <div className="space-y-6 relative">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center">
          <div className="bg-white rounded-xl p-6 shadow-xl flex items-center gap-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#1B7431]"></div>
            <div>
              <p className="font-medium text-gray-900">Submitting Application...</p>
              <p className="text-sm text-gray-600">Please wait while we process your application</p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Eligible Schemes</h1>
            <p className="text-gray-600 mt-2">Government schemes you may qualify for based on your profile</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-600">
              <span className="font-medium">{mockSchemes.filter(s => s.status === 'Active').length}</span> Active Schemes
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1B7431] focus:border-transparent"
            >
              <option value="all">All Status</option>
              <option value="Active">Active</option>
              <option value="Upcoming">Upcoming</option>
              <option value="Closed">Closed</option>
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-sm font-medium text-gray-700">Category:</label>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-[#1B7431] focus:border-transparent"
            >
              <option value="all">All Categories</option>
              <option value="Education">Education</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Agriculture">Agriculture</option>
              <option value="Housing">Housing</option>
              <option value="Employment">Employment</option>
              <option value="Financial">Financial</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchemes.length === 0 ? (
          <div className="col-span-full text-center py-12">
            <div className="text-gray-400 mb-4">
              <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6-4h6m2 5.291A7.962 7.962 0 0112 15c-2.34 0-4.29-.98-5.5-2.5" />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No schemes found</h3>
            <p className="text-gray-600">Try adjusting your filters to see more schemes.</p>
          </div>
        ) : (
          filteredSchemes.map((scheme) => {
            const mockCitizenId = citizen?.id || 'mock-citizen-123';
            const hasApplied = applications.some(app =>
              app.citizenId === mockCitizenId && app.schemeId === scheme.id
            );
            const isApplying = applyingSchemes.has(scheme.id);
            const application = applications.find(app =>
              app.citizenId === mockCitizenId && app.schemeId === scheme.id
            );

            return (
              <Card key={scheme.id} className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 overflow-hidden">
                <CardHeader className="pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">{scheme.title}</CardTitle>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {scheme.category}
                        </Badge>
                        <Badge
                          className={`text-xs ${
                            scheme.status === 'Active'
                              ? 'bg-green-100 text-green-800'
                              : scheme.status === 'Upcoming'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}
                        >
                          {scheme.status}
                        </Badge>
                      </div>
                      <CardDescription className="text-sm text-gray-600 line-clamp-3">
                        {scheme.description}
                      </CardDescription>
                    </div>
                    <div className="ml-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-[#1B7431]">₹{scheme.benefits}</div>
                        <div className="text-xs text-gray-500">Benefit Amount</div>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="pt-0">
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-gray-500">Deadline:</span>
                        <div className="font-medium text-gray-900">{scheme.applicationDeadline}</div>
                      </div>
                      <div>
                        <span className="text-gray-500">Eligibility:</span>
                        <div className="font-medium text-gray-900">{scheme.eligibilityCriteria.length} criteria</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-gray-600">
                        {hasApplied ? (
                        <span className="text-green-600 font-medium">
                          Applied on {application?.appliedDate ? application.appliedDate.toLocaleDateString() : 'Recent'}
                        </span>
                        ) : (
                          <span>{scheme.currentBeneficiaries} beneficiaries</span>
                        )}
                      </div>

                      <Button
                        onClick={() => handleApplyToScheme(scheme.id)}
                        disabled={isApplying || hasApplied}
                        className={`${
                          hasApplied
                            ? 'bg-green-100 text-green-800 hover:bg-green-100'
                            : 'bg-[#1B7431] hover:bg-[#145a27] text-white'
                        } transition-colors duration-200`}
                        size="sm"
                      >
                        {isApplying ? (
                          <>
                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current mr-2"></div>
                            Applying...
                          </>
                        ) : hasApplied ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Applied
                          </>
                        ) : (
                          'Apply Now'
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default EligibleSchemes;
