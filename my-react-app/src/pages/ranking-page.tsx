import { Box, Button, Text, VStack, Heading, Badge, HStack, Textarea } from "@chakra-ui/react";
import { ArrowUpIcon, ArrowDownIcon, ArrowBackIcon } from "@chakra-ui/icons";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { ApplyForm } from "@/types/user";
import { useRouter } from "next/router";
import Header_Web from "@/components/header";
import { useLecturer } from "@/context/LectureContext";
import { useAuth } from "@/context/AuthContext";
import { applicationService, jobServices } from "@/services/api";

const MotionBox = motion(Box);

// Ranking page for managing accepted applicants
// This page allows professors to view and rank accepted applicants.

export default function RankingPage() {
    const { /* currUser */ } = useAuth();
    const { /* lecturer, */ currentJob, setCurrentJob /*, updateJob */ } = useLecturer();
    const [selectedApplication, setSelectedApplication] = useState<ApplyForm | null>(null);
    const [commentInput, setCommentInput] = useState<string>('');
    const [isUpdatingRanking, setIsUpdatingRanking] = useState<boolean>(false);
    const [isCommentSaved, setIsCommentSaved] = useState<boolean>(false);
    const bgGradient = "linear(to-r, purple.500, blue.500)";
    const router = useRouter();

    const [rankedAcceptedApplications, setRankedAcceptedApplications] = useState<Array<ApplyForm>>([]);

    // Effect to set ranked accepted applications when job changes
    useEffect(() => {
        if (currentJob?.applications) {
            const acceptedApps = currentJob.applications.filter(app => app.status === "accepted");
            
            // Sort by existing ranking if available
            if (currentJob.ranking && currentJob.ranking.length > 0) {
                const sortedApps = [...acceptedApps].sort((a, b) => {
                    const aIndex = currentJob.ranking!.indexOf(a.tutor?.id || 0);
                    const bIndex = currentJob.ranking!.indexOf(b.tutor?.id || 0);
                    
                    // If both have rankings, sort by ranking order
                    if (aIndex !== -1 && bIndex !== -1) {
                        return aIndex - bIndex;
                    }
                    // If only one has ranking, it comes first
                    if (aIndex !== -1) return -1;
                    if (bIndex !== -1) return 1;
                    // If neither has ranking, maintain original order
                    return 0;
                });
                setRankedAcceptedApplications(sortedApps);
            } else {
                setRankedAcceptedApplications([...acceptedApps]);
            }
        }
    }, [currentJob]);

    // Effect to check if comment is already saved when modal opens
    useEffect(() => {
        if (selectedApplication) {
            setIsCommentSaved(!!selectedApplication.comments);
            setCommentInput(selectedApplication.comments || '');
        }
    }, [selectedApplication]);
  
    // Function to view details of a selected application
    const handleViewDetails = (application: ApplyForm) => setSelectedApplication(application);
    // Function to close the application details popup
    const handleClosePopUp = () => {
        setSelectedApplication(null);
        setCommentInput('');
        setIsCommentSaved(false);
    };
  
    // Function to move an application up in the ranking
    const handlePushUp = async (index: number) => {
      if (index > 0) {
        const newRankedList = [...rankedAcceptedApplications];
        [newRankedList[index], newRankedList[index - 1]] = [newRankedList[index - 1], newRankedList[index]];
        setRankedAcceptedApplications(newRankedList);
      }
    };
    
    // Function to move an application down in the ranking
    const handlePushDown = async (index: number) => {
        if (index < rankedAcceptedApplications.length - 1) {
            const newRankedList = [...rankedAcceptedApplications];
            [newRankedList[index], newRankedList[index + 1]] = [newRankedList[index + 1], newRankedList[index]];
            setRankedAcceptedApplications(newRankedList);
        }
    };

    // Function to update the ranking in the backend
    const handleUpdateRanking = async () => {
        if (currentJob && rankedAcceptedApplications.length > 0) {
            setIsUpdatingRanking(true);
            try {
                // Create ranking array based on current order
                const ranking = rankedAcceptedApplications.map(app => app.tutor?.id || 0);
                
                // Update ranking in backend
                await jobServices.updateRanking(currentJob.id.toString(), ranking);
                
                // Refresh the current job to get updated data
                await setCurrentJob(currentJob.id.toString());
                
                alert('Ranking updated successfully!');
            } catch (error) {
                console.error("Error updating ranking:", error);
                alert("Failed to update ranking. Please try again.");
            } finally {
                setIsUpdatingRanking(false);
            }
        }
    };
  
    console.log("Ranked Applications:", rankedAcceptedApplications);
  
    return (
        <>
          <div className="absolute"><Header_Web /></div>
          <div className="min-h-screen w-[100%] flex flex-row items-center justify-center bg-gradient-to-br from-black via-purple-950 to-violet-900 overflow-hidden">
            <Button 
              position="absolute"
              top="24" 
              left="4" 
              colorScheme="purple" 
              variant="ghost"
              onClick={() => router.push('/professor')}
              leftIcon={<ArrowBackIcon />}
            >
              Back
            </Button>
            <div className="min-h-screen w-[30%] flex flex-col justify-center items-center p-10">
              <div className="flex flex-col items-start justify-start gap-8">
                <Heading size="lg" textAlign="center" color="white" fontFamily="monospace">Rank Accepted Applicants</Heading>
                <Text textAlign="center" p={6} fontFamily="monospace" border="2px solid rgba(255, 255, 255, 0.2)" rounded="xl" color="white" className="backdrop-blur-sm bg-white/10">
                  Drag and rank accepted applicants in order of preference for {currentJob?.courseCode} - {currentJob?.courseName}.
                </Text>
                {currentJob && (
                  <div className="w-full">
                    <Text color="white" fontSize="sm" textAlign="center">
                      Course: {currentJob.courseCode} - {currentJob.courseName}
                    </Text>
                    <Text color="gray.300" fontSize="xs" textAlign="center">
                      {rankedAcceptedApplications.length} accepted applicant(s)
                    </Text>
                  </div>
                )}
                
                {/* Update Ranking Button */}
                <Button 
                  bgGradient={bgGradient} 
                  color="white" 
                  size="md" 
                  px={6} 
                  width="100%"
                  isLoading={isUpdatingRanking}
                  loadingText="Updating..."
                  _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                  transition="all 0.2s" 
                  onClick={handleUpdateRanking}
                  isDisabled={rankedAcceptedApplications.length === 0}
                >
                  <Text fontSize="12px">UPDATE RANKING</Text>
                </Button>
              </div>
            </div>
            <div className="min-h-full w-[70%] overflow-y-auto p-10">
              <VStack spacing={4} align="center" mt={14}>
                {rankedAcceptedApplications.map((application, i) => (
                  <MotionBox key={application.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2, delay: i * 0.1 }} className="w-[80%] p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300">
                    <div className="flex flex-row justify-between items-center gap-0">
                        <div className="flex flex-row items-center  justify-between">
                      <div className="flex flex-col gap-1">
                        <Button 
                          size="sm"
                          onClick={() => handlePushUp(i)}
                          colorScheme="purple"
                          variant="ghost"
                          _hover={{ bg: 'rgba(128, 90, 213, 0.2)' }}
                        >
                        <ArrowUpIcon />
                        </Button>
                        <Button 
                          size="sm"
                          onClick={() => handlePushDown(i)}
                          colorScheme="purple"
                          variant="ghost"
                          _hover={{ bg: 'rgba(128, 90, 213, 0.2)' }}
                        >
                        <ArrowDownIcon />
                        </Button>
                      </div>
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <Text color="white" fontSize="lg" fontWeight="bold" mb={1}>
                            {i + 1}. {application.tutor?.firstName} {application.tutor?.lastName}
                          </Text>
                        </div>
                        <Badge colorScheme="green" mb={2}>{application.status}</Badge>
                          <HStack>
                              <Text color="gray.500" fontSize="xs">Course:</Text>
                              <Text color="whitesmoke" mb={1}>
                                  {application.job?.courseCode} - {application.job?.courseName}
                              </Text>
                          </HStack>
                        
  
                      </div>
                        </div>
                      <Button bgGradient={bgGradient} color="white" size="md" px={6} _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} transition="all 0.2s" onClick={() => handleViewDetails(application)}>
                        <Text fontSize="10px">VIEW DETAILS</Text>
                      </Button>
                    </div>
                  </MotionBox>
                ))}
                {rankedAcceptedApplications.length === 0 && (
                  <Text color="white" textAlign="center" mt={10}>
                    No accepted applicants to rank for this course.
                  </Text>
                )}
              </VStack>
            </div>
    
            {selectedApplication && (
              <div className="fixed inset-0 flex items-center justify-center z-1">
                <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={handleClosePopUp} />
                <div className="relative bg-gradient-to-br from-gray-800 to-purple-900 p-8 rounded-xl w-[500px] border border-white/20 shadow-xl">
                  <div className="flex justify-between items-start mb-4">
                    <Text fontSize="xl" textColor="white" mb={2} className="font-bold">{selectedApplication.tutor?.firstName} {selectedApplication.tutor?.lastName}</Text>
                    <Button onClick={handleClosePopUp} bgColor="transparent" className="text-white/70" _hover={{ bgColor: "transparent", textColor: "red" }}>Close</Button>
                  </div>
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Course</Text>
                    <Text textColor="white" fontSize="md">{selectedApplication.job?.courseCode} - {selectedApplication.job?.courseName}</Text>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs">Experience</Text>
                      <div className="flex flex-wrap gap-2 mt-1">
                        {selectedApplication.skills && selectedApplication.skills.length > 0 ? (
                          selectedApplication.skills.map((skill: string, index: number) => (
                            <Badge key={index} colorScheme="purple">{skill}</Badge>
                          ))
                        ) : (
                          <Text className="text-gray-500" fontSize="sm">No skills listed</Text>
                        )}
                      </div>
                    </div>
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs">Description</Text>
                      <Text textColor="white">{selectedApplication.description}</Text>
                    </div>
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs">Status</Text>
                      <Badge colorScheme="green">{selectedApplication.status}</Badge>
                    </div>
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs" mb={2}>
                        Review Comments:
                        {isCommentSaved && (
                          <Text as="span" color="green.400" fontSize="xs" ml={2}>
                            (Comment saved and locked)
                          </Text>
                        )}
                      </Text>
                      <Textarea 
                          height={230} 
                          textColor={"whitesmoke"} 
                          border="1px solid rgba(255, 255, 255, 0.1)" 
                          bgColor={isCommentSaved ? "rgba(0, 0, 0, 0.2)" : "rgba(0, 0, 0, 0.4)"} 
                          fontFamily="monospace" 
                          width="100%" 
                          fontSize={12} 
                          p={3} 
                          mb={5} 
                          resize={"none"} 
                          placeholder={isCommentSaved ? "Comment has been saved and locked" : "Add your review comments..."} 
                          value={commentInput || selectedApplication.comments || ''} 
                          onChange={(e) => setCommentInput(e.target.value)}
                          isDisabled={isCommentSaved}
                          _disabled={{
                            cursor: "not-allowed",
                            opacity: 0.6,
                            backgroundColor: "rgba(100, 100, 100, 0.2)"
                          }}
                      />
                      <Button 
                          className="mt-2 w-full"
                          bgGradient={bgGradient}
                          color="white"
                          size="sm"
                          isDisabled={isCommentSaved || !commentInput.trim()}
                          onClick={async () => {
                              if (selectedApplication && commentInput.trim() && !isCommentSaved) {
                                  try {
                                      // Use the new comments API endpoint
                                      await applicationService.updateComments(
                                          selectedApplication.id.toString(), 
                                          commentInput.trim()
                                      );
                                      
                                      // Update the selected application with new comments
                                      setSelectedApplication({
                                          ...selectedApplication,
                                          comments: commentInput.trim()
                                      });
                                      
                                      // Update the ranked list with the new comments
                                      setRankedAcceptedApplications(prev => 
                                          prev.map(app => 
                                              app.id === selectedApplication.id 
                                                  ? { ...app, comments: commentInput.trim() }
                                                  : app
                                          )
                                      );
                                      
                                      setIsCommentSaved(true);
                                      alert('Comment saved successfully and locked!');
                                  } catch (error) {
                                      console.error("Error saving comment:", error);
                                      alert('Failed to save comment');
                                  }
                              }
                          }}
                          _disabled={{
                            opacity: 0.4,
                            cursor: "not-allowed"
                          }}
                      >
                          {isCommentSaved ? 'Comment Saved & Locked' : 'Add Comment'}
                      </Button>
                      {selectedApplication?.comments && (
                          <div className="mt-4 p-3 rounded bg-white/5 border border-white/10">
                              <Text className="text-gray-300/80" fontSize="xs">Saved Comment:</Text>
                              <Text className="text-white mt-1">{selectedApplication.comments}</Text>
                          </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </>
      );
    }
    