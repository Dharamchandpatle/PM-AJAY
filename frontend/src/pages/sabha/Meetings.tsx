import SabhaNavbar from "@/components/SabhaNavbar";
import SabhaSidebar from "@/components/SabhaSidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useSabhaAuth } from "@/hooks/useSabhaAuth";
import { motion } from "framer-motion";
import { Calendar, Clock, Plus, Users } from "lucide-react";
import { useState } from "react";

const Meetings = () => {
  const { meetings, addMeeting } = useSabhaAuth();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newMeeting, setNewMeeting] = useState({
    date: "",
    agenda: "",
    status: "Upcoming" as const
  });

  const handleAddMeeting = () => {
    if (newMeeting.date && newMeeting.agenda) {
      addMeeting(newMeeting);
      setNewMeeting({ date: "", agenda: "", status: "Upcoming" });
      setIsAddModalOpen(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Upcoming": return "bg-blue-100 text-blue-800";
      case "Completed": return "bg-green-100 text-green-800";
      case "Cancelled": return "bg-red-100 text-red-800";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  const upcomingMeetings = meetings.filter(m => m.status === "Upcoming");
  const pastMeetings = meetings.filter(m => m.status !== "Upcoming");

  return (
    <div className="min-h-screen bg-gray-50">
      <SabhaNavbar />
      <SabhaSidebar />

      <main className="ml-64 pt-16 p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-8"
        >
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Meetings</h1>
              <p className="text-gray-600">Manage Gram Sabha meetings and agendas</p>
            </div>
            <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Meeting
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add New Meeting</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="date">Date</Label>
                    <Input
                      id="date"
                      type="date"
                      value={newMeeting.date}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, date: e.target.value }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="agenda">Agenda</Label>
                    <Textarea
                      id="agenda"
                      placeholder="Meeting agenda..."
                      value={newMeeting.agenda}
                      onChange={(e) => setNewMeeting(prev => ({ ...prev, agenda: e.target.value }))}
                    />
                  </div>
                  <Button onClick={handleAddMeeting} className="w-full">
                    Add Meeting
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Upcoming Meetings */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Upcoming Meetings</h2>
            <div className="space-y-4">
              {upcomingMeetings.map((meeting) => (
                <Card key={meeting.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-5 w-5 text-blue-600" />
                        <div>
                          <CardTitle className="text-lg">{meeting.agenda}</CardTitle>
                          <p className="text-sm text-gray-600">{new Date(meeting.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(meeting.status)}>
                        {meeting.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>Expected: {meeting.attendees || 0} attendees</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {upcomingMeetings.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No upcoming meetings scheduled
                </div>
              )}
            </div>
          </div>

          {/* Past Meetings */}
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Past Meetings</h2>
            <div className="space-y-4">
              {pastMeetings.map((meeting) => (
                <Card key={meeting.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex items-center space-x-3">
                        <Clock className="h-5 w-5 text-gray-600" />
                        <div>
                          <CardTitle className="text-lg">{meeting.agenda}</CardTitle>
                          <p className="text-sm text-gray-600">{new Date(meeting.date).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(meeting.status)}>
                        {meeting.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>Attendees: {meeting.attendees || 0}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {pastMeetings.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  No past meetings found
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default Meetings;