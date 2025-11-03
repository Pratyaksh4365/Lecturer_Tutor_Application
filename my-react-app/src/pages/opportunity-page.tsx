import React from "react";
import Header_Web from "@/components/header"; 
import JobListItem from "@/components/JobListItem";
import Footer from "@/components/footer";
import {
  Box,
  Heading,
  Text,
  VStack,
  Flex,
  Badge,
} from "@chakra-ui/react"; 
import { useTutor } from "@/context/TutorContext"; 
import { Job, ApplyForm } from "@/types/user"; 
import { useEffect, useCallback } from "react"; 
import { useRouter } from "next/router"; 
import { motion } from "framer-motion";

const Motionbox = motion(Box); 

export default function Opportunity() { 
  const router = useRouter(); 
  const { 
    jobs, 
    getJobs, 
    tutor, 
    applications,
    setSelectedJob, 
    setSelectedApplication 
  } = useTutor(); 

  const fetchJobs = useCallback(() => {
    getJobs();
  }, [getJobs]);

  useEffect(() => {
    fetchJobs();
  }, [fetchJobs]);

  const handleApplyForJob = (job: Job) => {
    setSelectedJob(job);
    setSelectedApplication(null); // Clear any selected application
    router.push("/apply-page");
  };

  const handleUpdateApplication = (application: ApplyForm) => {
    setSelectedApplication(application);
    setSelectedJob(application.job || null); // Set the job from the application
    router.push("/apply-page");
  };

  return ( 
    <> 
      <div className="absolute"> 
        <Header_Web/> 
      </div> 
      <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-black via-purple-900 to-indigo-800"> 
        <div className="flex flex-row flex-1 overflow-hidden">
          <div className="w-[30%] flex flex-col justify-center items-center p-8 ml-12"> 
            <Heading fontFamily={"monospace"} textAlign={"center"} size={"lg"} textColor={"whitesmoke"}> 
              WELCOME TO OPPORTUNITY PAGE 
            </Heading> 
            <Text fontSize={"xl"} textColor={"gray.400"} mt={8} p={2} fontFamily={"monospace"} border={"2px solid rgba(255, 255, 255, 0.2)"} rounded={"xl"} className="backdrop-blur-sm bg-white/10"> 
              Discover exciting teaching positions and make a difference in students&apos; lives. Browse through our curated list of opportunities and apply to positions that match your expertise. 
            </Text>

            {tutor && (
              <Motionbox 
                initial={{ opacity: 0, y: 20 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.3 }}
                className="w-full mt-8 p-6 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10"
              >
                <Flex direction="column" align="center">
                  <Heading size="md" color="white" fontFamily="monospace">
                    {tutor.firstName} {tutor.lastName}
                  </Heading>
                  <Text color="gray.400" fontSize="sm" mt={1}>
                    {tutor.email}
                  </Text>
                  <Badge 
                    colorScheme="purple" 
                    mt={2}
                    px={3}
                    py={1}
                    borderRadius="full"
                  >
                    Tutor
                  </Badge>
                  <Text color="gray.400" fontSize="sm" mt={4}>
                    Selections: {tutor.selections}
                  </Text>
                  <Text color="gray.400" fontSize="sm" mt={2}>
                    Applications: {applications?.length || 0}
                  </Text>
                </Flex>
              </Motionbox>
            )}
          </div> 
          
          <div className="w-[70%] flex flex-col p-10"> 
            <div className="flex-1 overflow-y-auto overflow-x-hidden mt-16">
              <VStack spacing={4} align={"center"} width={"100%"} p={10}>
                {jobs
                  .filter((job: Job) => {
                    // Only show jobs that the user hasn't applied for
                    const hasApplied = applications?.some(app => app.job?.id === job.id);
                    return !hasApplied;
                  })
                  .map((job: Job, index: number) => ( 
                    <JobListItem
                      key={job.id}
                      job={job}
                      index={index}
                      tutorApplications={applications}
                      onApply={handleApplyForJob}
                      onUpdateApplication={handleUpdateApplication}
                    />
                  ))} 

                {jobs.filter((job: Job) => {
                  const hasApplied = applications?.some(app => app.job?.id === job.id);
                  return !hasApplied;
                }).length === 0 && (
                  <Text 
                    color="gray.400" 
                    fontSize="lg" 
                    fontFamily="monospace" 
                    textAlign="center"
                    mt={10}
                  >
                    {jobs.length > 0 
                      ? "You have applied for all available positions. Check the status page to track your applications."
                      : "No job opportunities available at the moment."
                    }
                  </Text>
                )}
              </VStack> 
            </div>
          </div> 
        </div>
        <Footer />
      </div>
    </> 
  ); 
}
