import React, { useState } from 'react';
import {
  Box,
  Button,
  Text,
  Badge,
  VStack,
  Flex,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Heading,
  Divider,
} from '@chakra-ui/react';
import { motion } from 'framer-motion';
import { Job, ApplyForm } from '@/types/user';

const Motionbox = motion(Box);

interface JobListItemProps {
  job: Job;
  index: number;
  tutorApplications: ApplyForm[];
  onApply: (job: Job) => void;
  onUpdateApplication: (application: ApplyForm) => void;
}

const JobListItem: React.FC<JobListItemProps> = ({ 
  job, 
  index,
  tutorApplications, 
  onApply, 
  onUpdateApplication 
}) => {
  const [showDetails, setShowDetails] = useState(false);

  // Check if tutor has already applied for this job
  const existingApplication = tutorApplications.find(
    app => app.job?.id === job.id
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'green';
      case 'rejected': return 'red';
      case 'pending': return 'yellow';
      default: return 'gray';
    }
  };

  const handleButtonClick = () => {
    if (existingApplication) {
      onUpdateApplication(existingApplication);
    } else {
      onApply(job);
    }
  };

  // Extract job type and session type from course name if formatted properly
  const extractJobInfo = () => {
    const parts = job.courseName.split(' - ');
    const baseCourseName = parts[0] || job.courseName;
    const jobType = parts[1] || 'Tutor';
    
    // Determine session type based on course code patterns or course name
    // Common patterns: LAB courses, PRAC courses, or courses with "lab" in name indicate Lab sessions
    // Otherwise default to Lecture
    const sessionType = (
      job.courseCode.toLowerCase().includes('lab') || 
      job.courseCode.toLowerCase().includes('prac') ||
      job.courseName.toLowerCase().includes('lab') ||
      job.courseName.toLowerCase().includes('practical')
    ) ? 'Lab' : 'Lecture';
    
    return { baseCourseName, jobType, sessionType };
  };

  const { baseCourseName, jobType, sessionType } = extractJobInfo();

  return (
    <>
      <Motionbox 
        key={index} 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.2, delay: index * 0.1 }} 
        className="w-[80%] p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
      > 
        <div className="flex flex-row justify-between items-center w-[100%]"> 
          <div className="flex flex-col flex-1"> 
            <Flex align="center" gap={3} mb={2}>
              <VStack align="start" spacing={1}>
                <Text color={"whitesmoke"} fontSize={"2xl"} fontWeight={"bold"} fontFamily={"monospace"}> 
                  {baseCourseName}
                </Text> 
                <Text color={"gray.400"} fontSize={"xs"}> 
                  &#40;{job.courseCode}&#41; 
                </Text>
              </VStack>
              
              {existingApplication && (
                <Badge 
                  colorScheme={getStatusColor(existingApplication.status)}
                  variant="solid"
                  borderRadius="full"
                  px={3}
                  py={1}
                  textTransform="uppercase"
                  fontSize="xs"
                  ml={4}
                >
                  {existingApplication.status}
                </Badge>
              )}
            </Flex>

            {/* Job details badges */}
            <Flex gap={2} mb={2}>
              <Badge colorScheme="purple" variant="outline" fontSize="xs">
                Position: {jobType}
              </Badge>
              <Badge colorScheme="blue" variant="outline" fontSize="xs">
                {sessionType}
              </Badge>
            </Flex>

            <Text color="gray.500" fontSize="sm" fontFamily="monospace">
              Lecturer: {job.lecturer?.firstName} {job.lecturer?.lastName}
            </Text>
            
            {/* Description preview */}
            <Text color="gray.400" fontSize="sm" fontFamily="monospace" mt={1} noOfLines={2}>
              {job.courseDescription || 'No description provided'}
            </Text>

            {/* View Details Link */}
            <Button
              variant="link"
              size="sm"
              color="purple.300"
              fontFamily="monospace"
              fontSize="xs"
              mt={2}
              onClick={() => setShowDetails(true)}
              _hover={{ color: "purple.200" }}
              p={0}
              h="auto"
              minH="auto"
            >
              View Full Details →
            </Button>
            
            {existingApplication && (
              <Text color="yellow.300" fontSize="xs" fontFamily="monospace" mt={2}>
                Application Status: {existingApplication.status.toUpperCase()}
              </Text>
            )}
          </div> 
          
          <Button 
            ml={20} 
            bgGradient={existingApplication ? "linear(to-r, gray.600, gray.700)" : "linear(to-r, purple.500, blue.500)"} 
            color={"white"} 
            size={"md"} 
            _hover={{
              transform: "translateY(-3px)", 
              boxShadow: existingApplication 
                ? "0 4px 20px rgba(128, 128, 128, 0.4)" 
                : "0 4px 20px rgba(128, 0, 128, 0.4)"
            }} 
            mr={"5"} 
            onClick={handleButtonClick}
            fontFamily="monospace"
          > 
            <Text fontSize={"12"}>
              {existingApplication ? "VIEW APPLICATION" : "APPLY"}
            </Text> 
          </Button> 
        </div> 
      </Motionbox>

      {/* Job Details Modal */}
      <Modal isOpen={showDetails} onClose={() => setShowDetails(false)} size="lg">
        <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
        <ModalContent
          bg="linear-gradient(135deg, rgba(20, 20, 30, 0.95), rgba(30, 10, 50, 0.95))"
          backdropFilter="blur(20px)"
          borderRadius="xl"
          border="1px solid"
          borderColor="whiteAlpha.200"
          color="white"
        >
          <ModalHeader>
            <Heading size="lg" fontFamily="monospace" color="white">
              Position Details
            </Heading>
          </ModalHeader>
          <ModalCloseButton color="white" _hover={{ bg: "whiteAlpha.200" }} />
          
          <ModalBody pb={6}>
            <VStack align="stretch" spacing={4}>
              {/* Course Information */}
              <Box>
                <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                  COURSE
                </Text>
                <Text fontSize="xl" fontWeight="bold" color="white" fontFamily="monospace">
                  {baseCourseName}
                </Text>
                <Text fontSize="md" color="gray.300" fontFamily="monospace">
                  ({job.courseCode})
                </Text>
              </Box>

              <Divider borderColor="whiteAlpha.300" />

              {/* Position Details */}
              <Flex gap={4} flexWrap="wrap">
                <Box>
                  <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                    POSITION
                  </Text>
                  <Badge colorScheme="purple" fontSize="sm" px={3} py={1}>
                    {jobType}
                  </Badge>
                </Box>
                <Box>
                  <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                    SESSION TYPE
                  </Text>
                  <Badge colorScheme="blue" fontSize="sm" px={3} py={1}>
                    {sessionType}
                  </Badge>
                </Box>
              </Flex>

              <Divider borderColor="whiteAlpha.300" />

              {/* Lecturer Information */}
              <Box>
                <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                  LECTURER
                </Text>
                <Text fontSize="lg" color="white" fontFamily="monospace">
                  {job.lecturer?.firstName} {job.lecturer?.lastName}
                </Text>
              </Box>

              <Divider borderColor="whiteAlpha.300" />

              {/* Full Description */}
              <Box>
                <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={2}>
                  COURSE DESCRIPTION
                </Text>
                <Text 
                  color="gray.300" 
                  fontSize="sm" 
                  fontFamily="monospace" 
                  lineHeight="1.6"
                  whiteSpace="pre-wrap"
                >
                  {job.courseDescription || 'No detailed description provided for this position.'}
                </Text>
              </Box>

              {/* Application Status if exists */}
              {existingApplication && (
                <>
                  <Divider borderColor="whiteAlpha.300" />
                  <Box>
                    <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                      YOUR APPLICATION STATUS
                    </Text>
                    <Badge 
                      colorScheme={getStatusColor(existingApplication.status)}
                      fontSize="sm" 
                      px={3} 
                      py={1}
                      textTransform="uppercase"
                    >
                      {existingApplication.status}
                    </Badge>
                  </Box>
                </>
              )}

              {/* Action Buttons */}
              <Flex gap={3} mt={4}>
                <Button
                  bgGradient={existingApplication ? "linear(to-r, gray.600, gray.700)" : "linear(to-r, purple.500, blue.500)"}
                  color="white"
                  onClick={() => {
                    setShowDetails(false);
                    handleButtonClick();
                  }}
                  _hover={{ 
                    transform: "translateY(-2px)",
                    boxShadow: existingApplication 
                      ? "0 4px 20px rgba(128, 128, 128, 0.4)" 
                      : "0 4px 20px rgba(128, 0, 128, 0.4)"
                  }}
                  fontFamily="monospace"
                  flex={1}
                >
                  {existingApplication ? "VIEW YOUR APPLICATION" : "APPLY FOR THIS POSITION"}
                </Button>
              </Flex>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    </>
  );
};

export default JobListItem; 