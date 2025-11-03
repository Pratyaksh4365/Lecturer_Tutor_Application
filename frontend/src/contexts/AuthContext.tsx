import { TutorService, userService } from "@/services/api/api";
import { Tutor } from "@/types/tutor";
import { addToast } from "@heroui/react";
import { useRouter } from "next/router";
import { createContext, ReactNode, useContext, useEffect, useState } from "react";

interface LoginCredentials {
    email: string;
    password: string;
    loginType: 'lecturer' | 'tutor'
}

interface AuthContextInterface {
    currUser: Tutor | null;
    userType: 'tutor' | 'lecturer' | null;
    isLoading: boolean;
    login(email: string, password: string, loginType: 'tutor' | 'lecturer'): Promise<boolean>;
    logout(): void;
}

export const AuthContext = createContext<AuthContextInterface | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [currUser, setCurrUser] = useState<Tutor | null>(null);
    const [userType, setUserType] = useState<'lecturer' | 'tutor' | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const router = useRouter();

    useEffect(() => {
        restoreSession();
    }, []);

    const restoreSession = async () => {
        try {
            const storeTutorId = localStorage.getItem('tutor');
            const storeLecturerId = localStorage.getItem('lecturer');

            if (storeTutorId) {
                const tutor: Tutor = await TutorService.getTutorById(storeTutorId);
                setCurrUser(tutor);
                setUserType('tutor');
            }
            // if(storeLecturerId){
            //     const lecturer: Lecturer = await TutorService.getTutorById(storeLecturerId);
            //     setCurrUser(lecturer);
            //     setUserType('tutor');
            // }


        } catch {
            localStorage.removeItem('tutor');
            localStorage.removeItem('lecturer');
            console.error('failed to restore session');
        } finally {
            setIsLoading(false);
        }
    }

    async function login(email: string, password: string, loginType: 'tutor' | 'lecturer'): Promise<boolean> {
        try {
            const credentials: LoginCredentials = { email, password, loginType };
            const response = await userService.login(credentials);
            setCurrUser(response.user);
            setUserType(response.userType);

            if (response.userType == 'tutor') {
                localStorage.setItem('tutor', (response.user as Tutor).id.toString());
                localStorage.removeItem('lecturer')
            }
            // else if(response.userType == 'lecturer'){
            //     localStorage.setItem('lecturer', (response.user as Lecturer).id.toString())
            // }

            addToast({
                title: "login Successful",
                description: "Welcome Back " + response.user?.firstname,
                color: "success",
                variant: "flat",
                timeout: 3000,
            })

            if (response.userType == 'tutor') {
                router.push("/")
            }
            return true
        } catch {
            addToast({
                title: "login failed",
                description: "An Error Occured",
                color: "warning",
                variant: "flat",
                timeout: 3000,
            })
            router.push("/")
            return false;
        }
    }
    function logout() {
        setCurrUser(null);
        setUserType(null);

        localStorage.removeItem('tutor');
        localStorage.removeItem('lecturer');

        addToast({
            title: "logged out",
            color: "success",
            variant: "flat",
            timeout: 3000,
        })

        router.push('/');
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
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}