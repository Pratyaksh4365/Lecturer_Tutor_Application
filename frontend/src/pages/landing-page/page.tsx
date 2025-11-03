import { CombinedBackground } from "@/components/ui/combined-background";
import { Button } from "@heroui/react";
import { useRouter } from "next/router";

export default function LandingPage(){
    const router = useRouter();
    return(
        <div className="relative flex flex-col items-center w-screen h-screen bg-neutral-950 overflow-hidden">
            {/* Combined Background Effects */}
            <CombinedBackground />
            
            {/* Content Layer */}
            <div className="absolute z-20 flex flex-col items-center justify-center w-full h-full">
                <div className="max-w-2xl mx-auto p-4 text-center">
                    <h1 className="relative z-10 text-lg md:text-7xl bg-clip-text text-transparent bg-linear-to-b from-neutral-200 to-neutral-600 font-sans font-bold mb-4">
                        Lecturer Tutor Application
                    </h1>
                    <p className="text-neutral-400 max-w-lg mx-auto my-2 text-sm relative z-10">
                        This is a remake of the Lecturer Tutor Application which I made earlier this year.
                        Experience the enhanced interface with interactive background effects.
                    </p>
                    <Button className="bg-linear-to-r from-purple-600 to-blue-500 shadow-xl drop-shadow-[0_0_25px_rgba(236,72,153,0.3)] mt-4" onClick={() => router.push('/register/tutor')}>
                        Lets Start
                    </Button>
                </div>
            </div>
        </div>
    )
}