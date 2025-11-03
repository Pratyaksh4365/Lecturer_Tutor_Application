import { Lecturer, Job, Course } from '../types/user';
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useAuth } from "./AuthContext";
import { useToast } from "@chakra-ui/react";
import { LecturerService, jobServices } from "@/services/api";

interface LecturerContextInterface {
    lecturer: Lecturer | null;
    jobs: Array<Job>;
    courses: Array<Course>;
    createJob: (job: Partial<Job>) => void;
    updateJob: (id: string, job: Partial<Job>) => void;
    deleteJob: (id: string) => void;
    getJobs: () => Promise<Array<Job>>;
    setCurrentJob: (id: string) => void;
    currentJob: Job | null;
    getCourses: () => Promise<void>;
    createAndAttachCourse: (courseName: string, courseCode: string)=>void;
    removeCourse: (courseId: number) => Promise<void>;
}

const LecturerContext = createContext<LecturerContextInterface | undefined>(undefined);

export default function LecturerProvider({children}: {children: ReactNode}) {
    const { currUser } = useAuth();
    const [lecturer, setLecturer] = useState<Lecturer | null>(null);
    const [jobs, setJobs] = useState<Array<Job>>([]);
    const [courses, setCourses] = useState<Array<Course>>([]);
    const [currentJob, setCurrentJobState] = useState<Job | null>(null);
    const toast = useToast();

    useEffect(() => {
        fetchLecturer();
    }, [currUser]);

    useEffect(() => {
        if (lecturer) {
            fetchJobs();
            fetchCourses();
        }
    }, [lecturer]);

    const fetchLecturer = async () => {
        console.log("fetchLecturer called, currUser:", currUser);
        if (currUser && 'id' in currUser) {
            // Check if this is a lecturer user (not a tutor)
            const userType = localStorage.getItem('lecturer') ? 'lecturer' : 'tutor';
            if (userType !== 'lecturer') {
                console.log("Current user is not a lecturer, skipping lecturer fetch");
                return;
            }
            
            try {
                console.log("Fetching lecturer with ID:", currUser.id);
                const lecturer = await LecturerService.getLecturerById(currUser.id.toString());
                console.log("Lecturer fetched successfully:", lecturer);
                setLecturer(lecturer);
            } catch (error) {
                console.error("Error fetching lecturer: ", error);
                toast({
                    title: "Error",
                    description: "Failed to fetch lecturer information",
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
            }
        } else {
            console.log("currUser is null");
        }
    };

    const fetchJobs = async () => {
        if (lecturer) {
            try {
                const allJobs = await jobServices.getAllJobs();
                console.log("All jobs fetched:", allJobs);
                console.log("Current lecturer:", lecturer);
                
                const lecturerJobs = allJobs.filter(job => {
                    console.log("Job lecturer:", job.lecturer);
                    // Use id consistently
                    const jobLecturerId = job.lecturer?.id;
                    const currentLecturerId = lecturer.id;
                    console.log("Comparing job lecturer ID:", jobLecturerId, "with current lecturer ID:", currentLecturerId);
                    return String(jobLecturerId) === String(currentLecturerId);
                });
                
                console.log("Filtered lecturer jobs:", lecturerJobs);
                setJobs(lecturerJobs);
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
    };

    const fetchCourses = async () => {
        if (lecturer) {
            try {
                const lecturerCourses = await LecturerService.getCourses(lecturer.id.toString());
                setCourses(lecturerCourses);
            } catch (error) {
                console.error("Error fetching lecturer courses: ", error);
                toast({
                    title: "Error",
                    description: "Failed to fetch your courses",
                    status: "error",
                    duration: 5000,
                    isClosable: true,
                });
            }
        }
    };

    const createJob = async (job: Partial<Job>) => {
        try {
            const newJob = await jobServices.createJob(job);
            if (lecturer) {
                // Use id consistently
                const lecturerId = lecturer.id;
                const jobId = newJob.id;
                await jobServices.attachToLecturer(jobId.toString(), lecturerId.toString());
            }
            await fetchJobs();
            toast({
                title: "Success",
                description: "Job created successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error creating job: ", error);
            toast({
                title: "Error",
                description: "Failed to create job",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    const updateJob = async (id: string, job: Partial<Job>) => {
        try {
            await jobServices.updateJob(id, job);
            await fetchJobs();
            toast({
                title: "Success",
                description: "Job updated successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error updating job: ", error);
            toast({
                title: "Error",
                description: "Failed to update job",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    const deleteJob = async (id: string) => {
        try {
            await jobServices.deleteJob(id);
            await fetchJobs();
            toast({
                title: "Success",
                description: "Job deleted successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error deleting job: ", error);
            toast({
                title: "Error",
                description: "Failed to delete job",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    const getJobs = async (): Promise<Array<Job>> => {
        return jobs;
    };

    const getCourses = async (): Promise<void> => {
        await fetchCourses();
    };

    const createAndAttachCourse = async (courseName: string, courseCode: string) => {
        if (!lecturer) {
            throw new Error("No lecturer found");
        }

        try {
            const newCourse = await LecturerService.createAndAttachCourse(
                lecturer.id.toString(), 
                courseName, 
                courseCode
            );
            
            // Refresh courses list
            await fetchCourses();
            
            toast({
                title: "Success",
                description: "Course created and attached successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });

            return newCourse;
        } catch (err) {
            console.error("Error creating course: ", err);
            const errorMessage =  "Failed to create course";
            toast({
                title: "Error",
                description: errorMessage,
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    const removeCourse = async (courseId: number): Promise<void> => {
        if (!lecturer) {
            throw new Error("No lecturer found");
        }

        try {
            await LecturerService.removeCourse(lecturer.id.toString(), courseId);

            // Refresh courses list
            await fetchCourses();
            
            toast({
                title: "Success",
                description: "Course removed successfully",
                status: "success",
                duration: 3000,
                isClosable: true,
            });
        } catch (err) {
            console.error("Error removing course: ", err);
            const errorMessage = ("Failed to remove course");
            toast({
                title: "Error",
                description: errorMessage,
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    const setCurrentJob = async (id: string) => {
        try {
            // Fetch the job data
            const job = await jobServices.getJobById(id);
            
            // Fetch the applications for this job
            const applications = await jobServices.getJobApplicants(id);
            
            // Combine job data with applications
            const jobWithApplications = {
                ...job,
                applications: applications
            };
            
            setCurrentJobState(jobWithApplications);
            toast({
                title: "Success",
                description: "Job loaded successfully",
                status: "success",
                duration: 2000,
                isClosable: true,
            });
        } catch (error) {
            console.error("Error fetching job: ", error);
            toast({
                title: "Error",
                description: "Failed to load job",
                status: "error",
                duration: 5000,
                isClosable: true,
            });
        }
    };

    return (
        <LecturerContext.Provider value={{
            lecturer,
            jobs,
            courses,
            createJob,
            updateJob,
            deleteJob,
            getJobs,
            setCurrentJob,
            currentJob,
            getCourses,
            createAndAttachCourse,
            removeCourse
        }}>
            {children}
        </LecturerContext.Provider>
    );
}

export function useLecturer() {
    const context = useContext(LecturerContext);
    if (!context) {
        throw new Error("useLecturer must be used within a LecturerProvider");
    }
    return context;
}

