import React, {
  createContext,
  ReactNode,
  useContext,
  useState,
  useEffect,
} from "react";
import { Lecturer, Tutor } from "../types/user";
import { useToast } from "@chakra-ui/react";
import { useRouter } from "next/router";
import { userService, TutorService, LecturerService } from "../services/api";



interface LoginCredentials {
  email: string;
  password: string;
  loginType?: 'lecturer' | 'tutor';
}

interface AuthContextInterface {
  currUser: Lecturer | Tutor | null;
  userType: 'lecturer' | 'tutor' | null;
  isLoading: boolean;
  login(email: string, password: string, loginType?: 'lecturer' | 'tutor'): Promise<boolean>;
  logout(): void;
}

const AuthContext = createContext<AuthContextInterface | undefined>(undefined);


export function AuthProvider({ children }: { children: ReactNode }) {
  const [currUser, setCurrUser] = useState<Lecturer | Tutor | null>(null);
  const [userType, setUserType] = useState<'lecturer' | 'tutor' | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const toast = useToast();
  const router = useRouter();

  
  useEffect(() => {
    

    restoreSession();
  }, []);

  const restoreSession = async () => {
    try {
      const storedTutorId = localStorage.getItem('tutor');
      const storedLecturerId = localStorage.getItem('lecturer');

      if (storedTutorId) {
        
        const tutor = await TutorService.getTutorById(storedTutorId);
        setCurrUser(tutor);
        setUserType('tutor');
      } else if (storedLecturerId) {
        
        const lecturer = await LecturerService.getLecturerById(storedLecturerId);
        setCurrUser(lecturer);
        setUserType('lecturer');
      }
    } catch {
      localStorage.removeItem('tutor');
      localStorage.removeItem('lecturer');
      console.error('Failed to restore session');
    } finally {
      setIsLoading(false);
    }
  };

  async function login(email: string, password: string, loginType?: 'lecturer' | 'tutor') : Promise<boolean> {
    try {
      const credentials: LoginCredentials = { email, password, loginType };
      const response = await userService.login(credentials);
      setCurrUser(response.user);
      setUserType(response.userType);

      
      if (response.userType === 'tutor' && response.user) {
        localStorage.setItem('tutor', (response.user as Tutor).id.toString());
        localStorage.removeItem('lecturer'); // Clear any existing lecturer session
      } else if (response.userType === 'lecturer' && response.user) {
        localStorage.setItem('lecturer', (response.user as Lecturer).id.toString());
        localStorage.removeItem('tutor'); // Clear any existing tutor session
      }

      // Show success toast
      toast({
        title: "Login successful",
        description: `Welcome back${response.user ? `, ${response.user.firstName}` : ''}!`,
        status: "success",
        duration: 3000,
        isClosable: true,
      });

      
      if (response.userType === 'tutor') {
        router.push("/opportunity-page");
      } else {
        router.push("/professor");
      }
      return true;
    } catch {
      toast({
        title: "Login failed",
        description: "Incorrect email or password",
        status: "error",
        duration: 4000,
        isClosable: true,
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  }

  function logout() {
    setCurrUser(null);
    setUserType(null);
    
    
    localStorage.removeItem('tutor');
    localStorage.removeItem('lecturer');
    
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
      status: "info",
      duration: 3000,
      isClosable: true,
    });
    
    router.push("/login");
  }

  return (
    <AuthContext.Provider value={{ currUser, userType, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}


export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error(
      "Ensure that the AuthProvider is properly wrapping the component tree."
    );
  }
  return context;
}
