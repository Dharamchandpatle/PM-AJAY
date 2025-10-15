import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface Citizen {
  id: string;
  citizenId: string;
  aadhaar: string;
  name: string;
  dob: string;
  address: string;
  mobile: string;
  email: string;
  income: number;
  occupation: string;
  familyMembers: number;
  isVerified: boolean;
}

interface CitizenContextType {
  citizen: Citizen | null;
  login: (identifier: string, password: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (updates: Partial<Citizen>) => void;
  isAuthenticated: boolean;
  loading: boolean;
}

const CitizenContext = createContext<CitizenContextType | undefined>(undefined);

export const useCitizen = () => {
  const context = useContext(CitizenContext);
  if (context === undefined) {
    throw new Error('useCitizen must be used within a CitizenProvider');
  }
  return context;
};

interface CitizenProviderProps {
  children: ReactNode;
}

export const CitizenProvider: React.FC<CitizenProviderProps> = ({ children }) => {
  const [citizen, setCitizen] = useState<Citizen | null>(null);
  const [loading, setLoading] = useState(false);

  // Mock citizen data
  const mockCitizen: Citizen = {
    id: 'CIT001',
    citizenId: 'CIT001',
    aadhaar: '123456789012',
    name: 'Dharamchand Patle',
    dob: '1985-06-15',
    address: 'Village Rampur, District Meerut, Uttar Pradesh - 250001',
    mobile: '9876543210',
    email: 'dharamchand.patle@email.com',
    income: 85000,
    occupation: 'Farmer',
    familyMembers: 4,
    isVerified: true
  };

  useEffect(() => {
    // Check if citizen is already logged in (from localStorage)
    const savedCitizen = localStorage.getItem('citizen');
    if (savedCitizen) {
      setCitizen(JSON.parse(savedCitizen));
    }
  }, []);

  const login = async (identifier: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      // Mock login - in real app, this would be an API call
      await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate API delay

      const cleanedIdentifier = identifier.trim();
      const normalizedIdentifier = cleanedIdentifier.toUpperCase();
      const matchesCitizenId = normalizedIdentifier === mockCitizen.citizenId.toUpperCase();
      const matchesAadhaar = cleanedIdentifier.replace(/\s+/g, '') === mockCitizen.aadhaar;

      if ((matchesCitizenId || matchesAadhaar) && password === 'password123') {
        setCitizen(mockCitizen);
        localStorage.setItem('citizen', JSON.stringify(mockCitizen));
        setLoading(false);
        return true;
      } else {
        setLoading(false);
        return false;
      }
    } catch (error) {
      setLoading(false);
      return false;
    }
  };

  const logout = () => {
    setCitizen(null);
    localStorage.removeItem('citizen');
  };

  const updateProfile = (updates: Partial<Citizen>) => {
    if (citizen) {
      const updatedCitizen = { ...citizen, ...updates };
      setCitizen(updatedCitizen);
      localStorage.setItem('citizen', JSON.stringify(updatedCitizen));
    }
  };

  const value: CitizenContextType = {
    citizen,
    login,
    logout,
    updateProfile,
    isAuthenticated: !!citizen,
    loading
  };

  return (
    <CitizenContext.Provider value={value}>
      {children}
    </CitizenContext.Provider>
  );
};