import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCitizenAuth } from '@/hooks/useCitizenAuth';
import {
    Building,
    CreditCard,
    Mail,
    MapPin,
    Phone,
    User
} from 'lucide-react';
import React from 'react';

const CitizenProfile: React.FC = () => {
  const { citizen } = useCitizenAuth();

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
        <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
        <p className="text-gray-600 mt-2">Manage your personal information and account details</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Personal Information */}
        <Card className="bg-white rounded-xl shadow-md border border-gray-100">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-[#1B7431] p-2 rounded-lg">
                <User className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">Personal Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <User className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Full Name</p>
                  <p className="text-lg font-semibold text-gray-900">{citizen?.name || 'Rajesh Kumar Sharma'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <CreditCard className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Aadhaar Number</p>
                  <p className="text-lg font-semibold text-gray-900">{citizen?.aadhaar || 'XXXX XXXX 1234'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Mail className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Email Address</p>
                  <p className="text-lg font-semibold text-gray-900">{citizen?.email || 'rajesh.sharma@email.com'}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Phone className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Mobile Number</p>
                  <p className="text-lg font-semibold text-gray-900">{citizen?.mobile || '+91 98765 43210'}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Address Information */}
        <Card className="bg-white rounded-xl shadow-md border border-gray-100">
          <CardHeader>
            <div className="flex items-center gap-3">
              <div className="bg-[#1B7431] p-2 rounded-lg">
                <MapPin className="h-5 w-5 text-white" />
              </div>
              <CardTitle className="text-xl font-bold text-gray-900">Address Information</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                <MapPin className="h-5 w-5 text-gray-500 mt-1" />
                <div>
                  <p className="text-sm font-medium text-gray-500">Residential Address</p>
                  <p className="text-sm text-gray-900 leading-relaxed">
                    123, Gandhi Nagar<br />
                    Sector 15, Part 2<br />
                    Gurugram, Haryana<br />
                    PIN: 122001
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <Building className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">District</p>
                  <p className="text-lg font-semibold text-gray-900">Gurugram</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                <MapPin className="h-5 w-5 text-gray-500" />
                <div>
                  <p className="text-sm font-medium text-gray-500">State</p>
                  <p className="text-lg font-semibold text-gray-900">Haryana</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Account Status */}
      <Card className="bg-white rounded-xl shadow-md border border-gray-100">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-gray-900">Account Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
              <div className="text-2xl font-bold text-green-600 mb-1">Active</div>
              <div className="text-sm text-green-700">Account Status</div>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg border border-blue-200">
              <div className="text-2xl font-bold text-blue-600 mb-1">5</div>
              <div className="text-sm text-blue-700">Total Applications</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg border border-purple-200">
              <div className="text-2xl font-bold text-purple-600 mb-1">3</div>
              <div className="text-sm text-purple-700">Approved Schemes</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default CitizenProfile;