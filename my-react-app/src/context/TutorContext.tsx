import { useAuth } from "./AuthContext";
import {Tutor, ApplyForm, Job, Course} from "../types/user";
import React, {  createContext, ReactNode, useState, useEffect, useContext } from "react";
import { applicationService, jobServices, TutorService, CourseService } from "@/services/api";
import { useToast } from "@chakra-ui/react";

interface TutorContextInterface{
    tutor: Tutor | null;
    jobs: Array<Job>;
    courses: Array<Course>;
    selectedJob: Job | null;
    selectedApplication: ApplyForm | null;
    application: ApplyForm | null;
    applications: Array<ApplyForm>;
    createApplication: (application: Partial<ApplyForm>) => void;
    setApplication: (id: string) => void;
    setSelectedJob: (job: Job | null) => void;
    setSelectedApplication: (application: ApplyForm | null) => void;
    getJobs: () => void;
    getCourses: () => void;
    createOrFindCourse: (courseName: string, courseCode: string) => Promise<Course>;
    updateApplication: (id: string, application: Partial<ApplyForm>) => void;
    acceptApplication: (id: string) => void;
    rejectApplication: (id: string) => void;
}

const TutorContext = createContext<TutorContextInterface | undefined>(undefined);

export default function TutorProvider({children} : {children : ReactNode}){
    const {currUser, userType} = useAuth();
    const [tutor, setTutor] = useState<Tutor | null>(null);
    const [jobs, setJobs] = useState<Array<Job>>([]);
    const [courses, setCourses] = useState<Array<Course>>([]);
    const [applications, setApplications] = useState<Array<ApplyForm>>([]);
    const [currentApplication, setCurrentApplication] = useState<ApplyForm | null>(null);
    const [selectedJob, setSelectedJob] = useState<Job | null>(null);
    const [selectedApplication, setSelectedApplication] = useState<ApplyForm | null>(null);
    const toast = useToast();

    useEffect(() => {
        const fetchTutor = async () => {
            if(currUser && 'id' in currUser && userType === 'tutor') {
                try {
                    const tutor = await TutorService.getTutorById(currUser.id.toString());
                    setTutor(tutor);
                } catch (error) {
                    console.error('Failed to fetch tutor data:', error);
                }
            }
        };
        fetchTutor();
    }, [currUser, userType]);

    useEffect(() => {
        if (tutor) {
            fetchApplications();
            getCourses(); // Fetch courses when tutor is loaded
        }       
    }, [tutor]);

    
    const fetchApplications = async() =>{
        if(tutor){
            try{
                const applications = await TutorService.getApplications(tutor.id.toString());
                setApplications(applications);
            } catch (error) {
                console.error("Error fetching applications: ", error);
                toast({
                    title: "Error",
                    description: "Failed to fetch applications",
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
            }
        }   

    }

    const getCourses = async() => {
        try {
            const courses = await CourseService.getAllCourses();
            setCourses(courses);
        } catch (error) {
            console.error("Error fetching courses: ", error);
            toast({
                title: "Error",
                description: "Failed to fetch courses",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    const createOrFindCourse = async(courseName: string, courseCode: string): Promise<Course> => {
        try {
            // First try to find existing course by courseCode
            const existingCourse = courses.find(
                course => course.courseCode.toLowerCase() === courseCode.trim().toLowerCase()
            );

            if (existingCourse) {
                toast({
                    title: "Course Found",
                    description: `Found existing course: ${existingCourse.courseName} (${existingCourse.courseCode})`,
                    status: "info",
                    duration: 3000,
                    isClosable: true
                });
                return existingCourse;
            }

            // If course doesn't exist, create it
            const newCourse = await CourseService.createCourse({
                courseName: courseName.trim(),
                courseCode: courseCode.trim().toUpperCase()
            });

            // Update local courses state
            setCourses(prev => [...prev, newCourse]);

            toast({
                title: "Course Created",
                description: `${newCourse.courseName} (${newCourse.courseCode}) has been created`,
                status: "success",
                duration: 3000,
                isClosable: true
            });

            return newCourse;
        } catch (error) {
            console.error("Error creating/finding course: ", error);
            toast({
                title: "Course Error",
                description: error instanceof Error ? error.message : "Failed to handle course",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
            throw error;
        }
    }

    const createApplication = async(application: Partial<ApplyForm>) => {
        try{
            const newApplication = await applicationService.createApplication(application);
            
            if(tutor) {
                await applicationService.assosiateWithTutor(newApplication.id.toString(), tutor.id.toString());
            }

            if (selectedJob) {
                await applicationService.assosiateWithJob(newApplication.id.toString(), selectedJob.id.toString());
            }

            // Refetch applications to get complete data with relationships
            await fetchApplications();
            
            toast({
                title: "Application submitted",
                description: selectedJob ? `Your application for ${selectedJob.courseName} has been successfully submitted` : "Your application has been successfully submitted",
                status: "success",
                duration: 5000,
                isClosable: true,
            });

            // Clear both selections after successful application
            setSelectedJob(null);
            setSelectedApplication(null);
        }catch(error){
            console.error("Error creating application: ", error);
            toast({
                title: "Error",
                description: "Failed to submit application",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
            
        }
    }

    const setApplication = async(id: string) => {
        try {
            const application = await applicationService.getApplicationById(id);
            setCurrentApplication(application);
            toast({
                title: "Success",
                description: "Application loaded successfully",
                status: "success",
                duration: 2000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error fetching application: ", error);
            toast({
                title: "Error",
                description: "Failed to load application",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    const getJobs = async() => {
        try{
            const jobs = await jobServices.getAllJobs();
            setJobs(jobs);
        } catch (error) {
            console.error("Error fetching jobs: ", error);
            toast({
                title: "Error",
                description: "Failed to fetch jobs",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    const updateApplication = async(id: string, application: Partial<ApplyForm>) => {
        try {
            await applicationService.updateApplication(id, application);
            await fetchApplications();
            toast({
                title: "Success",
                description: "Application updated successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
            
            // Clear selections after successful update
            setSelectedJob(null);
            setSelectedApplication(null);
        } catch (error) {
            console.error("Error updating application: ", error);
            toast({
                title: "Error",
                description: "Failed to update application",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    const acceptApplication = async(id: string) => {
        try {
            await applicationService.acceptApplication(id);
            await fetchApplications(); // Refresh applications
            toast({
                title: "Success",
                description: "Application accepted successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error accepting application: ", error);
            toast({
                title: "Error",
                description: "Failed to accept application",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    const rejectApplication = async(id: string) => {
        try {
            await applicationService.rejectApplication(id);
            await fetchApplications(); 
            toast({
                title: "Success",
                description: "Application rejected successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error rejecting application: ", error);
            toast({
                title: "Error",
                description: "Failed to reject application",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    }

    return (
        <TutorContext.Provider value={{
            tutor,
            jobs,
            courses,
            selectedJob,
            selectedApplication,
            application: currentApplication,
            applications,
            createApplication,
            setApplication,
            setSelectedJob,
            setSelectedApplication,
            getJobs,
            getCourses,
            createOrFindCourse,
            updateApplication,
            acceptApplication,
            rejectApplication
        }}>
            {children}
        </TutorContext.Provider>
    );
}

export  function useTutor(){
    const context = useContext(TutorContext);
    if(!context){
        throw new Error("useTutor must be used within a TutorProvider");
    }
    return context;
}


