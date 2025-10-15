import { GlassCard } from "@/components/GlassCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAdminAuth } from "@/hooks/useAdminAuth";
import { motion } from "framer-motion";
import { AlertTriangle, Bell, CheckCircle, Info, Search, X } from "lucide-react";
import { useMemo, useState } from "react";

const Notifications = () => {
  const { notifications, markNotificationAsRead } = useAdminAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [readFilter, setReadFilter] = useState("all");

  const filteredNotifications = useMemo(() => {
    return notifications.filter(notification => {
      const matchesSearch = notification.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           notification.message.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === "all" || notification.type === typeFilter;
      const matchesRead = readFilter === "all" ||
                         (readFilter === "read" && notification.read) ||
                         (readFilter === "unread" && !notification.read);
      return matchesSearch && matchesType && matchesRead;
    });
  }, [notifications, searchTerm, typeFilter, readFilter]);

  const getNotificationIcon = (type) => {
    const iconConfig = {
      success: { icon: CheckCircle, color: "text-success" },
      warning: { icon: AlertTriangle, color: "text-accent" },
      error: { icon: X, color: "text-destructive" },
      info: { icon: Info, color: "text-primary" }
    };
    const config = iconConfig[type];
    return <config.icon className={`h-5 w-5 ${config.color}`} />;
  };

  const getNotificationBadge = (type) => {
    const badgeConfig = {
      success: { variant: "default", text: "Success" },
      warning: { variant: "secondary", text: "Warning" },
      error: { variant: "destructive", text: "Error" },
      info: { variant: "outline", text: "Info" }
    };
    const config = badgeConfig[type];
    return <Badge variant={config.variant}>{config.text}</Badge>;
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const todayNotifications = notifications.filter(n => {
    const today = new Date().toDateString();
    return new Date(n.timestamp).toDateString() === today;
  });
  const thisWeekNotifications = notifications.filter(n => {
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return new Date(n.timestamp) > weekAgo;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center lg:text-left">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          Notifications Center
        </h1>
        <p className="text-lg text-muted-foreground">
          Stay updated with system alerts, beneficiary updates, and important announcements
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <GlassCard className="text-center p-6">
          <Bell className="mx-auto mb-3 h-10 w-10 text-primary" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {notifications.length}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Total Notifications</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <AlertTriangle className="mx-auto mb-3 h-10 w-10 text-destructive" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {unreadCount}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Unread</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <CheckCircle className="mx-auto mb-3 h-10 w-10 text-success" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {todayNotifications.length}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">Today</p>
        </GlassCard>
        <GlassCard className="text-center p-6">
          <Info className="mx-auto mb-3 h-10 w-10 text-accent" />
          <h3 className="mb-1 font-heading text-3xl font-bold text-foreground">
            {thisWeekNotifications.length}
          </h3>
          <p className="text-sm text-muted-foreground font-medium">This Week</p>
        </GlassCard>
      </div>

      {/* Filters and Actions */}
      <GlassCard className="p-6">
        <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search notifications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="success">Success</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="error">Error</SelectItem>
              </SelectContent>
            </Select>
            <Select value={readFilter} onValueChange={setReadFilter}>
              <SelectTrigger className="w-full sm:w-48">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </GlassCard>

      {/* Notifications Tabs */}
      <Tabs defaultValue="all" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="all">All ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Unread ({unreadCount})</TabsTrigger>
          <TabsTrigger value="today">Today ({todayNotifications.length})</TabsTrigger>
          <TabsTrigger value="this-week">This Week ({thisWeekNotifications.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredNotifications.map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className={`p-6 ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </h3>
                        {getNotificationBadge(notification.type)}
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markNotificationAsRead(notification.id)}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          {filteredNotifications.filter(n => !n.read).map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className="p-6 border-l-4 border-l-primary">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="font-semibold text-foreground">
                          {notification.title}
                        </h3>
                        {getNotificationBadge(notification.type)}
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                      </div>
                      <p className="text-sm text-foreground mb-3">
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markNotificationAsRead(notification.id)}
                    >
                      <CheckCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="today" className="space-y-4">
          {filteredNotifications.filter(n => {
            const today = new Date().toDateString();
            return new Date(n.timestamp).toDateString() === today;
          }).map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className={`p-6 ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="mt-1">
                      {getNotificationIcon(notification.type)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {notification.title}
                        </h3>
                        {getNotificationBadge(notification.type)}
                        {!notification.read && (
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                      <p className={`text-sm mb-3 ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {notification.message}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(notification.timestamp).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markNotificationAsRead(notification.id)}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </TabsContent>

        <TabsContent value="this-week" className="space-y-4">
          {filteredNotifications.filter(n => {
            const weekAgo = new Date();
            weekAgo.setDate(weekAgo.getDate() - 7);
            return new Date(n.timestamp) > weekAgo;
          }).map((notification) => (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <GlassCard className={`p-6 ${!notification.read ? 'border-l-4 border-l-primary' : ''}`}>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <h3 className={`font-semibold ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                      {notification.title}
                    </h3>
                    {getNotificationBadge(notification.type)}
                    {!notification.read && (
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <p className="text-xs text-muted-foreground">
                      {new Date(notification.timestamp).toLocaleString()}
                    </p>
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => markNotificationAsRead(notification.id)}
                      >
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
                <p className={`text-sm mt-2 ${!notification.read ? 'text-foreground' : 'text-muted-foreground'}`}>
                  {notification.message}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </TabsContent>
      </Tabs>

      {filteredNotifications.length === 0 && (
        <GlassCard className="p-12 text-center">
          <Bell className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
          <h3 className="text-lg font-medium text-foreground mb-2">No Notifications Found</h3>
          <p className="text-muted-foreground">
            No notifications match your current search and filter criteria.
          </p>
        </GlassCard>
      )}
    </motion.div>
  );
};

export default Notifications;