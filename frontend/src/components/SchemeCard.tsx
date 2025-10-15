import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Scheme } from '@/data/mockSchemes';
import { Calendar, ExternalLink, FileText, Info, Users } from 'lucide-react';
import React from 'react';

interface SchemeCardProps {
  scheme: Scheme;
  onApply: (schemeId: string) => void;
}

export const SchemeCard: React.FC<SchemeCardProps> = ({ scheme, onApply }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active':
        return 'bg-green-100 text-green-800';
      case 'Upcoming':
        return 'bg-blue-100 text-blue-800';
      case 'Closed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Income Generation':
        return 'bg-emerald-100 text-emerald-800';
      case 'Skill Development':
        return 'bg-blue-100 text-blue-800';
      case 'Infrastructure Support':
        return 'bg-purple-100 text-purple-800';
      case 'Healthcare':
        return 'bg-red-100 text-red-800';
      case 'Education':
        return 'bg-orange-100 text-orange-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getProgressPercentage = () => {
    return Math.round((scheme.currentBeneficiaries / scheme.maxBeneficiaries) * 100);
  };

  return (
    <Card className="h-full transition-all duration-200 hover:shadow-lg">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg mb-2">{scheme.title}</CardTitle>
            <div className="flex flex-wrap gap-2 mb-3">
              <Badge className={getCategoryColor(scheme.category)}>
                {scheme.category}
              </Badge>
              <Badge className={getStatusColor(scheme.status)}>
                {scheme.status}
              </Badge>
            </div>
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <Info className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>{scheme.title}</DialogTitle>
                <DialogDescription>{scheme.description}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6">
                <div>
                  <h4 className="font-semibold mb-3">Eligibility Criteria</h4>
                  <ul className="space-y-2">
                    {scheme.eligibilityCriteria.map((criteria, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 text-green-500">✓</span>
                        <span className="text-sm">{criteria}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Benefits</h4>
                  <ul className="space-y-2">
                    {scheme.benefits.map((benefit, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 text-blue-500">•</span>
                        <span className="text-sm">{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">Required Documents</h4>
                  <ul className="space-y-2">
                    {scheme.requiredDocuments.map((doc, index) => (
                      <li key={index} className="flex items-start">
                        <span className="mr-2 text-orange-500">📄</span>
                        <span className="text-sm">{doc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                  <div>
                    <p className="text-sm text-gray-600">Application Deadline</p>
                    <p className="font-medium">{new Date(scheme.applicationDeadline).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Available Slots</p>
                    <p className="font-medium">
                      {scheme.maxBeneficiaries - scheme.currentBeneficiaries} remaining
                    </p>
                  </div>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
        <CardDescription className="text-sm">
          {scheme.description}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Beneficiaries</span>
            <span className="font-medium">
              {scheme.currentBeneficiaries.toLocaleString()}/{scheme.maxBeneficiaries.toLocaleString()}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          <p className="text-xs text-muted-foreground mt-1">
            {getProgressPercentage()}% capacity utilized
          </p>
        </div>

        {/* Key Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Users className="h-4 w-4 text-muted-foreground" />
            <div>
              <span className="text-muted-foreground">Capacity:</span>
              <span className="font-medium ml-1">
                {scheme.maxBeneficiaries.toLocaleString()}
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <div>
              <span className="text-muted-foreground">Deadline:</span>
              <span className="font-medium ml-1">
                {new Date(scheme.applicationDeadline).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Eligibility Criteria Preview */}
        <div>
          <h4 className="font-medium text-sm mb-2 flex items-center">
            <FileText className="h-4 w-4 mr-1" />
            Key Eligibility Criteria
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {scheme.eligibilityCriteria.slice(0, 2).map((criteria, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2 text-green-500">✓</span>
                <span>{criteria}</span>
              </li>
            ))}
            {scheme.eligibilityCriteria.length > 2 && (
              <li className="text-primary text-xs">
                +{scheme.eligibilityCriteria.length - 2} more criteria
              </li>
            )}
          </ul>
        </div>

        {/* Benefits Preview */}
        <div>
          <h4 className="font-medium text-sm mb-2">Benefits</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            {scheme.benefits.slice(0, 2).map((benefit, index) => (
              <li key={index} className="flex items-start">
                <span className="mr-2 text-blue-500">•</span>
                <span>{benefit}</span>
              </li>
            ))}
            {scheme.benefits.length > 2 && (
              <li className="text-primary text-xs">
                +{scheme.benefits.length - 2} more benefits
              </li>
            )}
          </ul>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 pt-2">
          <Button
            onClick={() => onApply(scheme.id)}
            disabled={scheme.status !== 'Active'}
            className="flex-1"
          >
            {scheme.status === 'Active' ? 'Apply Now' : scheme.status}
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline" size="icon">
                <ExternalLink className="h-4 w-4" />
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Scheme Details</DialogTitle>
                <DialogDescription>
                  Complete information about {scheme.title}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Full Description</h4>
                  <p className="text-sm text-muted-foreground">{scheme.description}</p>
                </div>
                <div>
                  <h4 className="font-semibold">All Eligibility Criteria</h4>
                  <ul className="text-sm space-y-1">
                    {scheme.eligibilityCriteria.map((criteria, index) => (
                      <li key={index}>• {criteria}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold">All Benefits</h4>
                  <ul className="text-sm space-y-1">
                    {scheme.benefits.map((benefit, index) => (
                      <li key={index}>• {benefit}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
};