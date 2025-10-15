import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Edit, Mail, MapPin, Phone, User } from 'lucide-react';
import React from 'react';

interface ProfileInfoCardProps {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
  onEdit?: () => void;
  editable?: boolean;
}

export const ProfileInfoCard: React.FC<ProfileInfoCardProps> = ({
  title,
  icon,
  children,
  onEdit,
  editable = false
}) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg flex items-center">
          {icon && <span className="mr-2">{icon}</span>}
          {title}
        </CardTitle>
        {editable && onEdit && (
          <Button variant="ghost" size="sm" onClick={onEdit}>
            <Edit className="h-4 w-4 mr-1" />
            Edit
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {children}
      </CardContent>
    </Card>
  );
};

// Specific profile info components
interface PersonalInfoProps {
  name: string;
  aadhaar: string;
  dob: string;
  gender?: string;
  onEdit?: () => void;
}

export const PersonalInfo: React.FC<PersonalInfoProps> = ({ name, aadhaar, dob, gender, onEdit }) => {
  return (
    <ProfileInfoCard
      title="Personal Information"
      icon={<User className="h-5 w-5" />}
      onEdit={onEdit}
      editable={!!onEdit}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Full Name</label>
            <p className="text-sm text-gray-900 mt-1">{name}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Aadhaar Number</label>
            <p className="text-sm text-gray-900 mt-1 font-mono">
              {aadhaar.replace(/(\d{4})/g, '$1 ').trim()}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Date of Birth</label>
            <p className="text-sm text-gray-900 mt-1">
              {new Date(dob).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
          {gender && (
            <div>
              <label className="text-sm font-medium text-gray-500">Gender</label>
              <p className="text-sm text-gray-900 mt-1">{gender}</p>
            </div>
          )}
        </div>
      </div>
    </ProfileInfoCard>
  );
};

interface ContactInfoProps {
  address: string;
  mobile: string;
  email: string;
  onEdit?: () => void;
}

export const ContactInfo: React.FC<ContactInfoProps> = ({ address, mobile, email, onEdit }) => {
  return (
    <ProfileInfoCard
      title="Contact Information"
      icon={<Phone className="h-5 w-5" />}
      onEdit={onEdit}
      editable={!!onEdit}
    >
      <div className="space-y-3">
        <div>
          <label className="text-sm font-medium text-gray-500 flex items-center">
            <MapPin className="h-4 w-4 mr-1" />
            Address
          </label>
          <p className="text-sm text-gray-900 mt-1">{address}</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-500 flex items-center">
              <Phone className="h-4 w-4 mr-1" />
              Mobile Number
            </label>
            <p className="text-sm text-gray-900 mt-1 font-mono">{mobile}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500 flex items-center">
              <Mail className="h-4 w-4 mr-1" />
              Email Address
            </label>
            <p className="text-sm text-gray-900 mt-1">{email}</p>
          </div>
        </div>
      </div>
    </ProfileInfoCard>
  );
};

interface EconomicInfoProps {
  income: number;
  occupation: string;
  familyMembers: number;
  onEdit?: () => void;
}

export const EconomicInfo: React.FC<EconomicInfoProps> = ({
  income,
  occupation,
  familyMembers,
  onEdit
}) => {
  return (
    <ProfileInfoCard
      title="Economic Information"
      icon={<Calendar className="h-5 w-5" />}
      onEdit={onEdit}
      editable={!!onEdit}
    >
      <div className="space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-sm font-medium text-gray-500">Annual Income</label>
            <p className="text-sm text-gray-900 mt-1 font-semibold">
              ₹{income.toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Occupation</label>
            <p className="text-sm text-gray-900 mt-1">{occupation}</p>
          </div>
          <div>
            <label className="text-sm font-medium text-gray-500">Family Members</label>
            <p className="text-sm text-gray-900 mt-1">{familyMembers}</p>
          </div>
        </div>
      </div>
    </ProfileInfoCard>
  );
};