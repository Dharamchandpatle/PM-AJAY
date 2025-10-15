import { SharedDashboardHeader } from '@/components/SharedDashboardHeader';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCitizen } from '@/contexts/CitizenContext';
import { useDashboard } from '@/contexts/DashboardContext';
import { mockSchemes } from '@/data/mockSchemes';
import { toast } from '@/hooks/use-toast';
import {
    Bell,
    CheckCircle,
    Clock,
    FileText,
    Mail,
    Phone,
    User
} from 'lucide-react';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CitizenDashboard: React.FC = () => {
  const { citizen } = useCitizen();
  const { notifications, applications, stats, addApplication } = useDashboard();
  const navigate = useNavigate();
  const [applyingSchemes, setApplyingSchemes] = useState<Set<string>>(new Set());

  // Filter applications for current citizen (use mock data if not logged in)
  const mockCitizenId = citizen?.id || 'mock-citizen-123';
  const citizenApplications = applications.filter(app => app.citizenId === mockCitizenId);

    const handleApplyToScheme = async (schemeId: string) => {
    // Allow applying even without login for demo purposes
    setApplyingSchemes(prev => new Set(prev).add(schemeId));

    try {
      const scheme = mockSchemes.find(s => s.id === schemeId);
      if (!scheme) return;

      // Check if already applied (use mock citizen ID if not logged in)
      const mockCitizenId = citizen?.id || 'mock-citizen-123';
      const existingApplication = applications.some(app =>
        app.citizenId === mockCitizenId && app.schemeId === schemeId
      );
      if (existingApplication) {
        toast.error('You have already applied for this scheme.');
        return;
      }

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

      toast.success(`Successfully applied for ${scheme.title}!`);

    } catch (error) {
      console.error('Error applying to scheme:', error);
      toast.error('Failed to submit application. Please try again later.');
    } finally {
      setApplyingSchemes(prev => {
        const newSet = new Set(prev);
        newSet.delete(schemeId);
        return newSet;
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <SharedDashboardHeader title="Citizen Dashboard" subtitle="Manage your beneficiary applications and track scheme eligibility" />

      <div className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-[#1B7431] rounded-xl p-8 text-white shadow-md">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">
                Welcome back, {citizen?.name || 'Demo User'}!
              </h1>
              <p className="text-white/80 text-lg mb-4">
                Here's an overview of your beneficiary dashboard
              </p>
            </div>
            <div className="hidden md:block">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <User className="h-10 w-10 text-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Applications</p>
                  <p className="text-3xl font-bold text-gray-900">{citizenApplications.length}</p>
                </div>
                <div className="bg-[#1B7431]/10 p-3 rounded-xl">
                  <FileText className="h-6 w-6 text-[#1B7431]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Approved</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {citizenApplications.filter(app => app.status === 'approved').length}
                  </p>
                </div>
                <div className="bg-[#1B7431]/10 p-3 rounded-xl">
                  <CheckCircle className="h-6 w-6 text-[#1B7431]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Pending</p>
                  <p className="text-3xl font-bold text-gray-900">
                    {citizenApplications.filter(app => app.status === 'pending').length}
                  </p>
                </div>
                <div className="bg-[#1B7431]/10 p-3 rounded-xl">
                  <Clock className="h-6 w-6 text-[#1B7431]" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">Total Citizens</p>
                  <p className="text-3xl font-bold text-gray-900">1,250,000</p>
                </div>
                <div className="bg-[#1B7431]/10 p-3 rounded-xl">
                  <User className="h-6 w-6 text-[#1B7431]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile and Recent Applications */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Profile Information */}
        <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-500 p-2 rounded-lg">
                <User className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">Profile Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <User className="h-4 w-4 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">Full Name</p>
                  <p className="font-medium text-gray-900">{citizen?.name || 'Demo User'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <span className="h-4 w-4 text-gray-600">🆔</span>
                <div>
                  <p className="text-sm text-gray-600">Citizen ID</p>
                  <p className="font-medium text-gray-900">{citizen?.citizenId || 'DEMO-12345'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Mail className="h-4 w-4 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">Email</p>
                  <p className="font-medium text-gray-900">{citizen?.email || 'demo@example.com'}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                <Phone className="h-4 w-4 text-gray-600" />
                <div>
                  <p className="text-sm text-gray-600">Mobile</p>
                  <p className="font-medium text-gray-900">{citizen?.mobile || '+91 98765 43210'}</p>
                </div>
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <Button
                onClick={() => navigate('/citizen/profile')}
                variant="outline"
                className="w-full border-yellow-300 text-yellow-700 hover:bg-yellow-50"
              >
                View Full Profile
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Recent Applications */}
        <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
          <CardHeader className="pb-4">
            <div className="flex items-center gap-3">
              <div className="bg-yellow-500 p-2 rounded-lg">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">Recent Applications</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            {citizenApplications.length > 0 ? (
              <div className="space-y-3">
                {citizenApplications.slice(0, 3).map((application) => (
                  <div key={application.id} className="p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <h4 className="font-medium text-gray-900 text-sm">{application.schemeName}</h4>
                        <p className="text-xs text-gray-600 mt-1">
                          Applied on {application.appliedDate.toLocaleDateString()}
                        </p>
                      </div>
                      <Badge className={
                        application.status === 'approved' ? 'bg-green-100 text-green-800' :
                        application.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                        application.status === 'rejected' ? 'bg-red-100 text-red-800' :
                        'bg-gray-100 text-gray-800'
                      }>
                        {application.status}
                      </Badge>
                    </div>
                  </div>
                ))}
                {citizenApplications.length > 3 && (
                  <Button
                    onClick={() => navigate('/citizen/applications')}
                    variant="outline"
                    size="sm"
                    className="w-full mt-4 border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                  >
                    View All Applications ({citizenApplications.length})
                  </Button>
                )}
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                <p className="text-gray-500 font-medium">No applications yet</p>
                <p className="text-gray-400 text-sm">Start by applying to eligible schemes below</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Notifications */}
      <Card className="bg-white rounded-xl shadow-md border border-gray-100">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-[#1B7431] p-2 rounded-lg">
              <Bell className="h-5 w-5 text-white" />
            </div>
            <CardTitle className="text-xl font-bold text-gray-900">Recent Notifications</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">Application Approved</h4>
                  <p className="text-gray-600 text-sm mt-1">Your PM-KISAN application has been approved. Funds will be credited within 7 working days.</p>
                  <p className="text-xs text-gray-500 mt-2">2 hours ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="flex items-start gap-3">
                <Bell className="w-5 h-5 text-blue-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">New Scheme Available</h4>
                  <p className="text-gray-600 text-sm mt-1">PM-AWAS Yojana applications are now open for your district. Check eligibility now.</p>
                  <p className="text-xs text-gray-500 mt-2">1 day ago</p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-yellow-600 mt-0.5" />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 text-sm">Document Verification Pending</h4>
                  <p className="text-gray-600 text-sm mt-1">Please upload your income certificate for PMAY application verification.</p>
                  <p className="text-xs text-gray-500 mt-2">3 days ago</p>
                </div>
              </div>
            </div>
          </div>
          <Button
            onClick={() => navigate('/citizen/notifications')}
            variant="outline"
            size="sm"
            className="w-full mt-4 border-[#1B7431] text-[#1B7431] hover:bg-[#1B7431] hover:text-white"
          >
            View All Notifications
          </Button>
        </CardContent>
      </Card>      {/* Eligible Schemes */}
      <Card className="bg-white rounded-xl shadow-lg border border-gray-100">
        <CardHeader className="pb-4">
          <div className="flex items-center gap-3">
            <div className="bg-yellow-500 p-2 rounded-lg">
              <CheckCircle className="h-5 w-5 text-white" />
            </div>
            <div>
              <CardTitle className="text-xl font-bold text-gray-900">Eligible Schemes</CardTitle>
              <p className="text-gray-600 text-sm">Programs you may qualify for based on your profile</p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {mockSchemes.slice(0, 4).map((scheme) => {
              const hasApplied = citizenApplications.some(app => app.schemeId === scheme.id);

              return (
                <div key={scheme.id} className="border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all duration-300 hover:border-yellow-300">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h4 className="font-bold text-gray-900 text-lg mb-2">{scheme.title}</h4>
                      <p className="text-gray-600 text-sm mb-3">{scheme.description}</p>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs">
                          {scheme.category}
                        </Badge>
                        <Badge
                          variant={scheme.status === 'Active' ? 'default' : 'secondary'}
                          className={`text-xs ${
                            scheme.status === 'Active'
                              ? 'bg-green-100 text-green-800 hover:bg-green-100'
                              : 'bg-gray-100 text-gray-800 hover:bg-gray-100'
                          }`}
                        >
                          {scheme.status}
                        </Badge>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                      Deadline: {scheme.applicationDeadline}
                    </div>
                    <Button
                      onClick={() => hasApplied ? navigate('/citizen/applications') : handleApplyToScheme(scheme.id)}
                      disabled={scheme.status !== 'Active'}
                      className={`px-4 py-2 text-sm font-medium transition-all duration-200 ${
                        hasApplied
                          ? 'bg-green-500 hover:bg-green-600 text-white'
                          : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                      }`}
                    >
                      {hasApplied ? 'View Application' : 'Apply Now'}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="mt-6 text-center">
            <Button
              onClick={() => navigate('/citizen/schemes')}
              variant="outline"
              className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
            >
              View All Eligible Schemes ({mockSchemes.length})
            </Button>
          </div>
        </CardContent>
      </Card>
      </div>
    </div>
  );
};

export default CitizenDashboard;