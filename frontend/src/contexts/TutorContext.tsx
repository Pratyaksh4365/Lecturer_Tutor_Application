import { TutorService } from "@/services/api/api";
import { Tutor } from "@/types/tutor";
import { addToast } from "@heroui/react";
import { createContext, ReactNode, useContext, useState } from "react";

interface TutorContextInterface{
    createTutor(tutor: Partial<Tutor>) : Promise<boolean>;
}

export const TutorContext = createContext<TutorContextInterface | undefined>(undefined);

export function TutorContextProvider({children} : {children: ReactNode}){
    const [loading, setLoading] = useState<boolean>(true);
    // const [error, setError] = useState<string>("");
    async function createTutor(tutor : Partial<Tutor>) : Promise<boolean>{
        try{
            await TutorService.createTutor(tutor);  
            setLoading(false)  
            return true;
        }catch{
           
           return false;
        }

    }

    return (
        <TutorContext.Provider value = {{createTutor}}>
            {children}
        </TutorContext.Provider>
    )
}

export function useTutorContext(){
    const context = useContext(TutorContext);
    if(context === undefined){
        throw new Error("useTutorContext must be wrapped within a TutorContextProvider")
    }
    return context;
}