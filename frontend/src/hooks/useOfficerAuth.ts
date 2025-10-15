import { useOfficerContext } from "@/contexts/OfficerContext";

const useOfficerAuth = () => {
  return useOfficerContext();
};

export default useOfficerAuth;
