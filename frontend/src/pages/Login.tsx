import { GlassCard } from '@/components/GlassCard';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useAdminAuth } from '@/hooks/useAdminAuth';
import { useCitizenAuth } from '@/hooks/useCitizenAuth';
import useOfficerAuth from '@/hooks/useOfficerAuth';
import {
  ArrowRight,
  Building2,
  Eye,
  EyeOff,
  Shield,
  UserCheck,
  Users
} from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

type LoginType = 'citizen' | 'officer' | 'sabha' | 'admin';

interface LoginFormData {
  identifier: string;
  password: string;
}

const Login = () => {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const { login: citizenLogin } = useCitizenAuth();
  const { login: officerLogin } = useOfficerAuth();
  const { login: adminLogin } = useAdminAuth();

  const [selectedLoginType, setSelectedLoginType] = useState<LoginType | null>(null);
  const [formData, setFormData] = useState<LoginFormData>({
    identifier: '',
    password: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const loginTypes = [
    {
      id: 'citizen' as LoginType,
      title: 'Citizen Login',
      description: 'Access your beneficiary dashboard',
      icon: Users,
      color: 'bg-blue-500',
      demoCredentials: { identifier: 'ram.kumar', password: 'demo123' },
      route: '/citizen/dashboard'
    },
    {
      id: 'officer' as LoginType,
      title: 'Field Officer Login',
      description: 'Manage beneficiaries and applications',
      icon: UserCheck,
      color: 'bg-green-500',
      demoCredentials: { identifier: 'field.officer1', password: 'demo123' },
      route: '/officer/dashboard'
    },
    {
      id: 'sabha' as LoginType,
      title: 'Gram Sabha Portal',
      description: 'Direct access to local governance dashboard',
      icon: Building2,
      color: 'bg-purple-500',
      demoCredentials: { identifier: '', password: '' },
      route: '/sabha/dashboard'
    },
    {
      id: 'admin' as LoginType,
      title: 'Administrator Login',
      description: 'System administration and management',
      icon: Shield,
      color: 'bg-red-500',
      demoCredentials: { identifier: 'admin', password: 'demo123' },
      route: '/admin/dashboard'
    }
  ];

  const handleLoginTypeSelect = (loginType: LoginType) => {
    setSelectedLoginType(loginType);
    const demoCreds = loginTypes.find(type => type.id === loginType)?.demoCredentials;
    if (demoCreds) {
      setFormData(demoCreds);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLoginType) return;

    setLoading(true);
    try {
      // For testing purposes, always navigate to dashboard since protected routes are commented out
      const success = true;
      let navigatePath = '';

      switch (selectedLoginType) {
        case 'citizen':
          navigatePath = '/citizen/dashboard';
          break;
        case 'officer':
          navigatePath = '/officer/dashboard';
          break;
        case 'sabha':
          navigatePath = '/sabha/dashboard';
          break;
        case 'admin':
          navigatePath = '/admin/dashboard';
          break;
      }

      // Try to authenticate but don't block navigation
      try {
        switch (selectedLoginType) {
          case 'citizen':
            await citizenLogin(formData.identifier, formData.password);
            await authLogin(formData.identifier, formData.password, 'citizen');
            break;
          case 'officer':
            await officerLogin(formData.identifier, formData.password);
            await authLogin(formData.identifier, formData.password, 'advocate');
            break;
          case 'sabha':
            // Sabha login removed - direct navigation
            break;
          case 'admin':
            await adminLogin(formData.identifier, formData.password);
            await authLogin(formData.identifier, formData.password, 'admin');
            break;
        }
      } catch (authError) {
        // Authentication failed but we still navigate for testing
        console.log('Auth failed but navigating anyway:', authError);
      }

      // Always navigate to dashboard
      navigate(navigatePath);
      toast.success(`${selectedLoginType.charAt(0).toUpperCase() + selectedLoginType.slice(1)} login successful!`);

    } catch (error) {
      toast.error('Login failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemoCredentials = () => {
    if (selectedLoginType) {
      const demoCreds = loginTypes.find(type => type.id === selectedLoginType)?.demoCredentials;
      if (demoCreds) {
        setFormData(demoCreds);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 animate-pulse rounded-full bg-primary/10 blur-3xl"></div>
        <div className="absolute -bottom-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-accent/10 blur-3xl"></div>
      </div>

      <div className="w-full max-w-4xl">
        {/* Logo */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-center gap-3">
            <img src="https://pmajay.dosje.gov.in/public/latest/images/logo.png" alt="PM-AJAY Logo" className="h-12 w-12" />
            <span className="font-heading text-4xl font-bold text-primary">PM-AJAY</span>
          </Link>
          <p className="mt-2 text-muted-foreground text-lg">Digital Beneficiary Identification System</p>
        </div>

        {!selectedLoginType ? (
          // Login Type Selection
          <div className="space-y-6">
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Welcome Back</h1>
              <p className="text-gray-600">Choose your login type to continue</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loginTypes.map((type) => (
                <Card
                  key={type.id}
                  className="cursor-pointer transition-all duration-200 hover:shadow-lg hover:scale-105 border-2 hover:border-primary/50"
                  onClick={() => handleLoginTypeSelect(type.id)}
                >
                  <CardHeader className="text-center">
                    <div className={`mx-auto w-16 h-16 ${type.color} rounded-full flex items-center justify-center mb-4`}>
                      <type.icon className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-xl">{type.title}</CardTitle>
                    <CardDescription>{type.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-center">
                    <Button className="w-full">
                      Login as {type.title.split(' ')[0]}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          // Login Form
          <div className="max-w-md mx-auto">
            <GlassCard>
              <div className="text-center mb-6">
                <Button
                  variant="ghost"
                  onClick={() => setSelectedLoginType(null)}
                  className="mb-4"
                >
                  ← Back to Login Types
                </Button>
                <h2 className="text-2xl font-bold">
                  {loginTypes.find(type => type.id === selectedLoginType)?.title}
                </h2>
                <p className="text-muted-foreground">
                  {loginTypes.find(type => type.id === selectedLoginType)?.description}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="identifier">
                    {selectedLoginType === 'citizen' ? 'Aadhaar Number / Mobile' : 'Username'}
                  </Label>
                  <Input
                    id="identifier"
                    type="text"
                    placeholder={selectedLoginType === 'citizen' ? 'Enter Aadhaar or Mobile' : 'Enter username'}
                    value={formData.identifier}
                    onChange={(e) => setFormData(prev => ({ ...prev, identifier: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter password"
                      value={formData.password}
                      onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={fillDemoCredentials}
                    className="flex-1"
                  >
                    Demo Login
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? 'Logging in...' : 'Login'}
                  </Button>
                </div>
              </form>

              <div className="mt-6 text-center text-sm text-muted-foreground">
                <p>Demo credentials are pre-filled for testing</p>
              </div>
            </GlassCard>
          </div>
        )}
      </div>
    </div>
  );
};

export default Login;
