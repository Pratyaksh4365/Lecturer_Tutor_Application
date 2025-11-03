import Header_Web from "@/components/header";
import Footer from "@/components/footer";
import { Box, Button, Heading, Text, VStack, Flex, Badge } from "@chakra-ui/react";
import { useTutor } from "@/context/TutorContext";
import { ApplyForm } from "@/types/user";
import { useState } from "react";
import { useRouter } from "next/router";
import { motion } from "framer-motion";

const Motionbox = motion(Box);

// Component for displaying individual application status
interface ApplicationStatusItemProps {
  application: ApplyForm;
  index: number;
  onViewApplication: (application: ApplyForm) => void;
}

const ApplicationStatusItem: React.FC<ApplicationStatusItemProps> = ({ 
  application, 
  index,
  onViewApplication 
}) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'accepted': return 'green';
      case 'rejected': return 'red';
      case 'pending': return 'yellow';
      default: return 'gray';
    }
  };

  return (
    <Motionbox 
      key={index} 
      initial={{ opacity: 0, y: 20 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ duration: 0.2, delay: index * 0.1 }} 
      className="w-[80%] p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
    > 
      <div className="flex flex-row justify-between items-center w-[100%]"> 
        <div className="flex flex-col flex-1"> 
          <Flex align="center" gap={3}>
            <VStack align="start" spacing={1}>
              <Text color={"whitesmoke"} fontSize={"2xl"} fontWeight={"bold"} fontFamily={"monospace"}> 
                {application.job?.courseName || 'Course Name N/A'} 
              </Text> 
              <Text color={"gray.400"} fontSize={"xs"}> 
                &#40;{application.job?.courseCode || 'N/A'}&#41; 
              </Text>
            </VStack>
            
            <Badge 
              colorScheme={getStatusColor(application.status)}
              variant="solid"
              borderRadius="full"
              px={3}
              py={1}
              textTransform="uppercase"
              fontSize="xs"
              ml={4}
            >
              {application.status}
            </Badge>
          </Flex>

          {/* Lecturer Info */}
          <Text color="gray.500" fontSize="sm" fontFamily="monospace" mt={2}>
            Lecturer: {application.job?.lecturer?.firstName} {application.job?.lecturer?.lastName}
          </Text>
          
          {/* Application Info */}
          <Text color="gray.400" fontSize="sm" fontFamily="monospace" mt={1}>
            Applicant: {application.tutor?.firstName || 'N/A'} {application.tutor?.lastName || ''}
          </Text>
          
          <Text color="yellow.300" fontSize="xs" fontFamily="monospace" mt={2}>
            Status: {application.status.toUpperCase()}
          </Text>
        </div> 
        
        <Button 
          ml={20} 
          bgGradient="linear(to-r, gray.600, gray.700)" 
          color={"white"} 
          size={"md"} 
          _hover={{
            transform: "translateY(-3px)", 
            boxShadow: "0 4px 20px rgba(128, 128, 128, 0.4)"
          }} 
          mr={"5"} 
          onClick={() => onViewApplication(application)}
          fontFamily="monospace"
        > 
          <Text fontSize={"12"}>
            VIEW DETAILS
          </Text> 
        </Button> 
      </div> 
    </Motionbox>
  );
};

export default function Status() { 
  const router = useRouter(); 
  const { 
    tutor, 
    applications
  } = useTutor(); 

  const [selectedApplication, setSelectedApplication] = useState<ApplyForm | null>(null);

  const handleViewApplication = (application: ApplyForm) => {
    setSelectedApplication(application);
  };

  const handleBackToOpportunities = () => {
    router.push("/opportunity-page");
  };

  return ( 
    <> 
      <div className="absolute"> 
        <Header_Web/> 
      </div> 
      <div className="h-screen w-screen flex flex-col bg-gradient-to-br from-black via-purple-900 to-indigo-800"> 
        <div className="flex flex-row flex-1 overflow-hidden">
          <div className="w-[30%] flex flex-col justify-center items-center p-8 ml-12"> 
            {/* Back to Opportunities Button */}
            <div className="w-full mb-6 mt-16">
              <Button 
                leftIcon={<Text fontSize="lg">←</Text>}
                colorScheme="purple" 
                variant="outline"
                size="md"
                onClick={handleBackToOpportunities} 
                fontFamily="monospace"
                width="100%"
                _hover={{ 
                  bg: "purple.900", 
                  transform: "translateY(-2px)",
                  borderColor: "purple.400"
                }}
                borderColor="purple.600"
                color="purple.300"
              >
                Back to Opportunities
              </Button>
            </div>

            <Heading fontFamily={"monospace"} textAlign={"center"} size={"lg"} textColor={"whitesmoke"}> 
              APPLICATION STATUS 
            </Heading> 
            <Text fontSize={"xl"} textColor={"gray.400"} mt={8} p={2} fontFamily={"monospace"} border={"2px solid rgba(255, 255, 255, 0.2)"} rounded={"xl"} className="backdrop-blur-sm bg-white/10"> 
              Track the status of your submitted applications and view detailed feedback from lecturers. 
            </Text>

            {/* Tutor Profile Section */}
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
                    Total Applications: {applications?.length || 0}
                  </Text>
                </Flex>
              </Motionbox>
            )}
          </div> 
          
          <div className="w-[70%] flex flex-col p-10"> 
            <div className="flex-1 overflow-y-auto overflow-x-hidden mt-16">
              <VStack spacing={4} align={"center"} width={"100%"} p={10}>
                {applications && applications.length > 0 ? (
                  applications.map((application: ApplyForm, index: number) => ( 
                    <ApplicationStatusItem
                      key={application.id}
                      application={application}
                      index={index}
                      onViewApplication={handleViewApplication}
                    />
                  ))
                ) : (
                  <Text 
                    color="gray.400" 
                    fontSize="lg" 
                    fontFamily="monospace" 
                    textAlign="center"
                    mt={10}
                  >
                    You haven&apos;t submitted any applications yet.
                  </Text>
                )}
              </VStack> 
            </div>
          </div>
        </div>

        {/* Application Details Modal */}
        {selectedApplication && (
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50" onClick={() => setSelectedApplication(null)}>
            <div className="bg-gradient-to-br from-purple-900 via-purple-900 to-indigo-800 border-white/20 rounded-2xl p-8 max-w-2xl w-[90%] max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              {/* Close Button */}
              <div className="flex justify-between items-center mb-6">
                <Heading color="whitesmoke" fontFamily="monospace" fontSize="2xl">
                  Application Details
                </Heading>
                <Button 
                  colorScheme="red" 
                  size="sm" 
                  onClick={() => setSelectedApplication(null)}
                  fontFamily="monospace"
                >
                  ✕
                </Button>
              </div>
              
              {/* Job Information */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Position Applied For:
                </Text>
                <Text fontSize="xl" color="white" fontFamily="monospace" fontWeight="bold">
                  {selectedApplication.job?.courseName?.split(' - ')[0] || selectedApplication.job?.courseName || 'N/A'}
                </Text>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace">
                  ({selectedApplication.job?.courseCode || 'N/A'})
                </Text>

                {/* Position and Session Type Badges */}
                <Flex gap={2} mt={3} flexWrap="wrap">
                  <Badge colorScheme="purple" fontSize="xs" px={2} py={1}>
                    Position: {selectedApplication.job?.courseName?.split(' - ')[1] || 'Tutor'}
                  </Badge>
                  <Badge colorScheme="blue" fontSize="xs" px={2} py={1}>
                    {(
                      selectedApplication.job?.courseCode?.toLowerCase().includes('lab') || 
                      selectedApplication.job?.courseCode?.toLowerCase().includes('prac') ||
                      selectedApplication.job?.courseName?.toLowerCase().includes('lab') ||
                      selectedApplication.job?.courseName?.toLowerCase().includes('practical')
                    ) ? 'Lab' : 'Lecture'}
                  </Badge>
                </Flex>
              </Box>

              {/* Lecturer Information */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Course Lecturer:
                </Text>
                <Text fontSize="lg" color="white" fontFamily="monospace">
                  {selectedApplication.job?.lecturer?.firstName} {selectedApplication.job?.lecturer?.lastName}
                </Text>
              </Box>

              {/* Applicant Information */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Applicant:
                </Text>
                <Text fontSize="lg" color="white" fontFamily="monospace">
                  {selectedApplication.tutor?.firstName || 'N/A'} {selectedApplication.tutor?.lastName || ''}
                </Text>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mt={1}>
                  {selectedApplication.email}
                </Text>
              </Box>

              {/* Skills */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Skills:
                </Text>
                <Flex wrap="wrap" gap={2}>
                  {selectedApplication.skills && selectedApplication.skills.length > 0 ? (
                    selectedApplication.skills.map((skill, index) => (
                      <Badge key={index} colorScheme="purple" mr={2} mb={1}>
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    <Text color="gray.500" fontSize="sm" fontFamily="monospace">
                      No skills listed
                    </Text>
                  )}
                </Flex>
              </Box>

              {/* Academic Credentials */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Academic Credentials:
                </Text>
                <Flex wrap="wrap" gap={2}>
                  {selectedApplication.academicCredentials && selectedApplication.academicCredentials.length > 0 ? (
                    selectedApplication.academicCredentials.map((credential, index) => (
                      <Badge key={index} colorScheme="orange" mr={2} mb={1}>
                        {credential}
                      </Badge>
                    ))
                  ) : (
                    <Text color="gray.500" fontSize="sm" fontFamily="monospace">
                      No academic credentials listed
                    </Text>
                  )}
                </Flex>
              </Box>

              {/* Course Experience */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Course Experience:
                </Text>
                <div>
                  <Text className="text-gray-300/80" fontSize="xs">Course Experience</Text>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {selectedApplication.courses && selectedApplication.courses.length > 0 ? (
                      selectedApplication.courses.map((course, index) => (
                        <Badge key={index} colorScheme="cyan" variant="solid">
                          {course.courseName} ({course.courseCode})
                        </Badge>
                      ))
                    ) : (
                      <Text className="text-gray-500" fontSize="sm">No course experience listed</Text>
                    )}
                  </div>
                </div>
              </Box>

              {/* Description */}
              <Box mb={6}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Description:
                </Text>
                <Text color="white" fontSize="sm" fontFamily="monospace" lineHeight="1.6">
                  {selectedApplication.description || 'No description provided'}
                </Text>
              </Box>

              {/* Status */}
              <Box mb={4}>
                <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                  Application Status:
                </Text>
                <Badge 
                  colorScheme={
                    selectedApplication.status === 'accepted' ? 'green' :
                    selectedApplication.status === 'rejected' ? 'red' : 'yellow'
                  }
                  variant="solid"
                  fontSize="md"
                  px={3}
                  py={1}
                  borderRadius="full"
                  textTransform="uppercase"
                >
                  {selectedApplication.status}
                </Badge>
              </Box>

              {/* Course Description */}
              {selectedApplication.job?.courseDescription && (
                <Box mb={6}>
                  <Text color="gray.400" fontSize="sm" fontFamily="monospace" mb={2}>
                    Course Description:
                  </Text>
                  <Text 
                    color="gray.300" 
                    fontSize="sm" 
                    fontFamily="monospace" 
                    lineHeight="1.6"
                    p={3}
                    bg="rgba(0, 0, 0, 0.3)"
                    borderRadius="md"
                    border="1px solid rgba(255, 255, 255, 0.1)"
                    whiteSpace="pre-wrap"
                    maxH="200px"
                    overflow="auto"
                  >
                    {selectedApplication.job.courseDescription}
                  </Text>
                </Box>
              )}
            </div>
          </div>
        )}
        <Footer />
      </div> 
    </> 
  ); 
}
