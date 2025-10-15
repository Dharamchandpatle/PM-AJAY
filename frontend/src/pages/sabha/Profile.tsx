import SabhaNavbar from "@/components/SabhaNavbar";
import SabhaSidebar from "@/components/SabhaSidebar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useSabhaAuth } from "@/hooks/useSabhaAuth";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, User } from "lucide-react";

const Profile = () => {
  const { user } = useSabhaAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      <SabhaNavbar />
      <SabhaSidebar />

      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Profile</h1>
            <p className="text-gray-600">Your Gram Sabha member information</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Card */}
            <Card className="lg:col-span-1">
              <CardHeader className="text-center">
                <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-12 w-12 text-blue-600" />
                </div>
                <CardTitle className="text-xl">{user.name}</CardTitle>
                <Badge variant="secondary" className="mt-2">
                  {user.position}
                </Badge>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <MapPin className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Assigned Village</p>
                    <p className="font-medium">{user.assignedVillage}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Contact</p>
                    <p className="font-medium">{user.contact}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="font-medium">{user.email}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Details */}
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Member Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Full Name</label>
                      <p className="text-lg font-semibold">{user.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Position</label>
                      <p className="text-lg">{user.position}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Assigned Village</label>
                      <p className="text-lg">{user.assignedVillage}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Contact Number</label>
                      <p className="text-lg">{user.contact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Account Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-gray-600">Email Address</label>
                      <p className="text-lg">{user.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-600">Member ID</label>
                      <p className="text-lg font-mono">{user.id}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Responsibilities</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-gray-700">
                    <li>• Review and approve beneficiary applications</li>
                    <li>• Verify field officer recommendations</li>
                    <li>• Forward applications to district level when required</li>
                    <li>• Organize and conduct Gram Sabha meetings</li>
                    <li>• Maintain records of all beneficiary schemes</li>
                    <li>• Ensure transparency in beneficiary selection process</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Profile;