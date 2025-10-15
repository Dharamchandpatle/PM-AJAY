import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import useOfficerAuth from "@/hooks/useOfficerAuth";
import { CheckCircle2, RefreshCcw } from "lucide-react";
import { useEffect, useState } from "react";

const SettingsPage = () => {
  const { settings, updateSettings, loading } = useOfficerAuth();
  const [localSettings, setLocalSettings] = useState(settings);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setLocalSettings(settings);
  }, [settings]);

  const handleToggle = (key: keyof typeof localSettings) => {
    setLocalSettings(prev => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleSubmit = async () => {
    await updateSettings(localSettings);
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground">Control notification preferences and data sync behaviour</p>
        </div>
        {saved && (
          <Alert className="w-fit border-emerald-200 bg-emerald-50 text-emerald-700">
            <CheckCircle2 className="h-4 w-4" />
            <div>
              <AlertTitle className="text-sm font-medium">Updated</AlertTitle>
              <AlertDescription className="text-xs">Preferences saved successfully.</AlertDescription>
            </div>
          </Alert>
        )}
      </div>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-lg">Notifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-muted/30 p-4">
            <div>
              <Label className="text-sm font-medium text-foreground">Email alerts</Label>
              <p className="text-xs text-muted-foreground">Receive reminders for pending verifications and approaching deadlines.</p>
            </div>
            <Switch checked={localSettings.emailNotifications} onCheckedChange={() => handleToggle("emailNotifications")} />
          </div>
          <div className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-muted/30 p-4">
            <div>
              <Label className="text-sm font-medium text-foreground">SMS alerts</Label>
              <p className="text-xs text-muted-foreground">Get critical updates when offline from the Field Officer mobile app.</p>
            </div>
            <Switch checked={localSettings.smsNotifications} onCheckedChange={() => handleToggle("smsNotifications")} />
          </div>
        </CardContent>
      </Card>

      <Card className="border border-border/60">
        <CardHeader>
          <CardTitle className="text-lg">Data sync & accessibility</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-muted/30 p-4">
            <div>
              <Label className="text-sm font-medium text-foreground">Automatic sync</Label>
              <p className="text-xs text-muted-foreground">Keep dashboard data updated every 30 minutes when connected to the HQ network.</p>
            </div>
            <Switch checked={localSettings.autoSync} onCheckedChange={() => handleToggle("autoSync")} />
          </div>
          <div className="flex items-start justify-between gap-4 rounded-lg border border-border/60 bg-muted/30 p-4">
            <div>
              <Label className="text-sm font-medium text-foreground">Dark mode</Label>
              <p className="text-xs text-muted-foreground">Optimise the interface for evening field work and low-light environments.</p>
            </div>
            <Switch checked={localSettings.darkMode} onCheckedChange={() => handleToggle("darkMode")} />
          </div>
        </CardContent>
        <CardFooter className="flex items-center justify-between border-t border-border/60 bg-muted/20 py-4">
          <p className="text-xs text-muted-foreground">Changes take effect immediately across the Field Officer suite.</p>
          <Button onClick={handleSubmit} disabled={loading} className="gap-2">
            {loading ? <RefreshCcw className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
            Save preferences
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default SettingsPage;
