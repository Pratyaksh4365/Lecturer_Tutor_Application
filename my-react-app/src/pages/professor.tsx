import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import {
  Button,
  Heading,
  Text,
  VStack,
  HStack,
  Box,
  Input,
  useDisclosure,
  useToast,
  Badge,
  Divider,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Flex,
  Select,
  RadioGroup,
  Radio,
  Stack
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import Header_Web from "@/components/header";
import { useLecturer } from "@/context/LectureContext";
import BarChart from "@/components/barchart";
import { CreateJobModal } from "./createJob";
import { applicationService } from "@/services/api";
import { ApplyForm } from "@/types/user";

// Professor page for managing applicants and courses
// This page allows professors to view, filter, and manage job applicants, as well as manage their courses.
  
  const MotionBox = motion(Box);
  
  // Course Management Modal Component
  function CourseManagementModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { courses, getCourses, createAndAttachCourse, removeCourse } = useLecturer();
    const toast = useToast();
    const [newCourseName, setNewCourseName] = useState("");
    const [newCourseCode, setNewCourseCode] = useState("");
    const [courseNameError, setCourseNameError] = useState("");
    const [courseCodeError, setCourseCodeError] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
      if (isOpen) {
        getCourses();
      }
    }, [isOpen, getCourses]);

    // Real-time validation functions
    const validateCourseName = (name: string) => {
      if (!name.trim()) {
        setCourseNameError("");
        return true;
      }
      const courseNamePattern = /^[A-Za-z]/;
      if (!courseNamePattern.test(name.trim())) {
        setCourseNameError("Must start with a letter");
        return false;
      }
      setCourseNameError("");
      return true;
    };

    const validateCourseCode = (code: string) => {
      if (!code.trim()) {
        setCourseCodeError("");
        return true;
      }
      const courseCodePattern = /^COSC\d{4}$/i;
      if (!courseCodePattern.test(code.trim())) {
        setCourseCodeError("Format: COSCxxxx (e.g., COSC2511)");
        return false;
      }
      setCourseCodeError("");
      return true;
    };

    const handleCreateCourse = async () => {
      if (!newCourseName.trim() || !newCourseCode.trim()) {
        toast({
          title: "Missing Information",
          description: "Please enter both course name and course code",
          status: "error",
          duration: 3000,
          isClosable: true
        });
        return;
      }

      // Validate Course Code format
      const courseCodePattern = /^COSC\d{4}$/;
      if (!courseCodePattern.test(newCourseCode.trim().toUpperCase())) {
        toast({
          title: "Invalid Course Code Format",
          description: "Course code must follow the format COSCxxxx (e.g., COSC1234)",
          status: "error",
          duration: 4000,
          isClosable: true
        });
        return;
      }

      // Validate Course Name format
      const courseNamePattern = /^[A-Za-z]/;
      if (!courseNamePattern.test(newCourseName.trim())) {
        toast({
          title: "Invalid Course Name Format",
          description: "Course name must start with an alphabetic character",
          status: "error",
          duration: 4000,
          isClosable: true
        });
        return;
      }

      setIsSubmitting(true);
      try {
        await createAndAttachCourse(newCourseName.trim(), newCourseCode.trim());
        setNewCourseName("");
        setNewCourseCode("");
        setCourseNameError("");
        setCourseCodeError("");
      } catch {
        // Error handling is done in the context method
      } finally {
        setIsSubmitting(false);
      }
    };

    const handleRemoveCourse = async (courseId: number) => {
      try {
        await removeCourse(courseId);
      } catch {
        // Error handling is done in the context method
      }
    };

    const handleClose = () => {
      setNewCourseName("");
      setNewCourseCode("");
      setCourseNameError("");
      setCourseCodeError("");
      onClose();
    };

    return (
      <Modal isOpen={isOpen} onClose={handleClose} size="xl">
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
            <Heading size="lg" textAlign="center" fontFamily="monospace">
              Course Management
            </Heading>
          </ModalHeader>
          <ModalCloseButton color="white" _hover={{ bg: "whiteAlpha.200" }} />
          
          <ModalBody pb={6}>
            <VStack spacing={6} align="stretch">
              {/* Add New Course Section */}
              <Box p={4} bg="whiteAlpha.100" borderRadius="md">
                <Heading size="md" mb={4} fontFamily="monospace">Add New Course</Heading>
                <VStack spacing={4}>
                  <FormControl isInvalid={!!courseNameError}>
                    <FormLabel fontSize="sm">Course Name</FormLabel>
                    <Input
                      placeholder="Course Name (e.g., Full Stack Development)"
                      value={newCourseName}
                      onChange={(e) => {
                        setNewCourseName(e.target.value);
                        validateCourseName(e.target.value);
                      }}
                      bg="whiteAlpha.100"
                      border={courseNameError ? "1px solid red" : "1px solid rgba(255, 255, 255, 0.3)"}
                      _focus={{
                        borderColor: courseNameError ? "red.400" : "purple.400",
                        boxShadow: courseNameError ? "0 0 0 1px red" : "0 0 0 1px purple"
                      }}
                    />
                    {courseNameError && (
                      <FormErrorMessage>{courseNameError}</FormErrorMessage>
                    )}
                  </FormControl>
                  
                  <FormControl isInvalid={!!courseCodeError}>
                    <FormLabel fontSize="sm">Course Code</FormLabel>
                    <Input
                      placeholder="Course Code (e.g., COSC2511)"
                      value={newCourseCode}
                      onChange={(e) => {
                        setNewCourseCode(e.target.value);
                        validateCourseCode(e.target.value);
                      }}
                      bg="whiteAlpha.100"
                      border={courseCodeError ? "1px solid red" : "1px solid rgba(255, 255, 255, 0.3)"}
                      _focus={{
                        borderColor: courseCodeError ? "red.400" : "purple.400",
                        boxShadow: courseCodeError ? "0 0 0 1px red" : "0 0 0 1px purple"
                      }}
                    />
                    {courseCodeError && (
                      <FormErrorMessage>{courseCodeError}</FormErrorMessage>
                    )}
                  </FormControl>
                  
                  <Button
                    colorScheme="purple"
                    onClick={handleCreateCourse}
                    isLoading={isSubmitting}
                    loadingText="Creating..."
                    isDisabled={!newCourseName.trim() || !newCourseCode.trim() || courseNameError !== "" || courseCodeError !== ""}
                    w="full"
                  >
                    Create & Attach Course
                  </Button>
                </VStack>
              </Box>

              {/* Existing Courses Section */}
              <Box>
                <Heading size="md" mb={4} fontFamily="monospace">Your Courses</Heading>
                {courses.length > 0 ? (
                  <VStack spacing={3} align="stretch">
                    {courses.map((course) => (
                      <Flex
                        key={course.id}
                        p={3}
                        bg="whiteAlpha.100"
                        borderRadius="md"
                        justify="space-between"
                        align="center"
                      >
                        <Box>
                          <Text fontWeight="bold">{course.courseName}</Text>
                          <Text fontSize="sm" color="gray.300">{course.courseCode}</Text>
                        </Box>
                        <Button
                          size="sm"
                          colorScheme="red"
                          onClick={() => handleRemoveCourse(course.id)}
                        >
                          Remove
                        </Button>
                      </Flex>
                    ))}
                  </VStack>
                ) : (
                  <Text color="gray.300" textAlign="center" fontStyle="italic">
                    No courses attached yet. Create your first course above.
                  </Text>
                )}
              </Box>
            </VStack>
          </ModalBody>
        </ModalContent>
      </Modal>
    );
  }
  
  export default function ProfessorPage() {
    const { jobs, currentJob, setCurrentJob } = useLecturer();
    const [selectedApplication, setSelectedApplication] = useState<ApplyForm | null>(null);
    const [applicationList, setApplicationList] = useState<Array<ApplyForm>>([]);
    const [applicationMap, setApplicationMap] = useState<Map<string, number>>(new Map());
    const [showChart, setShowChart] = useState<boolean>(false);
    const [showCreateJobModal, setShowCreateJobModal] = useState<boolean>(false);
    const { isOpen: isCourseManagementOpen, onOpen: onCourseManagementOpen, onClose: onCourseManagementClose } = useDisclosure();
    const bgGradient = "linear(to-r, purple.500, blue.500)";
    const router = useRouter();

    // Updated search and filter states
    const [courseNameSearch, setCourseNameSearch] = useState('');
    const [tutorNameSearch, setTutorNameSearch] = useState('');
    const [skillsSearch, setSkillsSearch] = useState('');
    const [availabilityFilter, setAvailabilityFilter] = useState<string>('all'); // 'all', 'fulltime', 'parttime'
    const [groupBy, setGroupBy] = useState<string>('none'); // 'none', 'course', 'availability'
    const [filteredApplications, setFilteredApplications] = useState<ApplyForm[]>([]);
    const [groupedApplications, setGroupedApplications] = useState<{[key: string]: ApplyForm[]}>({});

    useEffect(() => {
        if (currentJob && currentJob.applications) {
            const pendingApplications = currentJob.applications.filter(app => app.status === "pending");
            setApplicationList(pendingApplications);
            setFilteredApplications(pendingApplications);
        }
    }, [currentJob]);

    useEffect(() => {
        handleSearch();
    }, []);

    const handleSearch = () => {
        let results = [...applicationList];
        
        // Apply course name filter
        if (courseNameSearch.trim()) {
            results = results.filter(application => 
                application.job.courseName.toLowerCase().includes(courseNameSearch.toLowerCase())
            );
        }

        // Apply tutor name filter
        if (tutorNameSearch.trim()) {
            results = results.filter(application => 
                `${application.tutor?.firstName || ''} ${application.tutor?.lastName || ''}`
                    .toLowerCase()
                    .includes(tutorNameSearch.toLowerCase())
            );
        }

        // Apply skills filter
        if (skillsSearch.trim()) {
            results = results.filter(application => 
                application.skills && application.skills.some((skill: string) => 
                    skill.toLowerCase().includes(skillsSearch.toLowerCase())
                )
            );
        }

        // Apply availability filter - Fixed logic
        if (availabilityFilter !== 'all') {
            results = results.filter(application => {
                // Get the availability value and normalize it
                let availability = application.availability;
                
                // If no availability field exists, create a fallback based on skills
                if (!availability) {
                    availability = (application.skills && application.skills.length > 3) ? 'fulltime' : 'parttime';
                }
                
                // Normalize the availability value to lowercase for comparison
                const normalizedAvailability = availability.toLowerCase().replace(/\s+/g, '');
                
                // Handle different possible formats
                if (normalizedAvailability.includes('full') || normalizedAvailability.includes('fulltime')) {
                    return availabilityFilter === 'fulltime';
                } else if (normalizedAvailability.includes('part') || normalizedAvailability.includes('parttime')) {
                    return availabilityFilter === 'parttime';
                }
                
                return false;
            });
        }

        // Apply grouping
        if (groupBy === 'course') {
            // Group by course name alphabetically
            results.sort((a, b) => a.job.courseName.localeCompare(b.job.courseName));
            const grouped = results.reduce((acc, application) => {
                const key = application.job.courseName;
                if (!acc[key]) acc[key] = [];
                acc[key].push(application);
                return acc;
            }, {} as {[key: string]: ApplyForm[]});
            setGroupedApplications(grouped);
        } else if (groupBy === 'availability') {
            // Group by availability
            const grouped = results.reduce((acc, application) => {
                const originalAvailability = application.availability;
                
                // Determine the display availability
                const displayAvailability = !originalAvailability 
                    ? (application.skills && application.skills.length > 3) ? 'Full Time' : 'Part Time'
                    : (() => {
                        const normalizedAvailability = originalAvailability.toLowerCase().replace(/\s+/g, '');
                        if (normalizedAvailability.includes('full') || normalizedAvailability.includes('fulltime')) {
                            return 'Full Time';
                        } else if (normalizedAvailability.includes('part') || normalizedAvailability.includes('parttime')) {
                            return 'Part Time';
                        }
                        return originalAvailability;
                    })();
                
                if (!acc[displayAvailability]) acc[displayAvailability] = [];
                acc[displayAvailability].push(application);
                return acc;
            }, {} as {[key: string]: ApplyForm[]});
            setGroupedApplications(grouped);
        } else {
            setGroupedApplications({});
        }

        setFilteredApplications(results);
    };

    useEffect(() => {
        handleSearch();
    }, [courseNameSearch, tutorNameSearch, skillsSearch, availabilityFilter, groupBy, applicationList]);

    useEffect(() => {
        const newMap = new Map<string, number>();
        if (filteredApplications && filteredApplications.length > 0) {
            filteredApplications.forEach(application => {
                const key = `${application.tutor?.firstName || ''} ${application.tutor?.lastName || ''}`;
                const count = applicationMap.get(key) || 0;
                newMap.set(key, count + 1);
            });
        }
        setApplicationMap(newMap);
    }, [filteredApplications]);

    const handleAcceptApplication = async () => {
        if (selectedApplication && currentJob) {
            try {
                // Use the correct API method for accepting applications
                await applicationService.acceptApplication(selectedApplication.id.toString());
                
                // Refresh the current job to get updated data
                await setCurrentJob(currentJob.id.toString());
                
                // Clear the selected application
                setSelectedApplication(null);
                
                console.log("Application accepted successfully");
            } catch (error) {
                console.error("Error accepting application:", error);
                alert("Failed to accept application. Please try again.");
            }
        }
    };

    const handleRejectApplication = async () => {
        if (selectedApplication && currentJob) {
            try {
                // Use the correct API method for rejecting applications
                await applicationService.rejectApplication(selectedApplication.id.toString());
                
                // Refresh the current job to get updated data
                await setCurrentJob(currentJob.id.toString());
                
                // Clear the selected application
                setSelectedApplication(null);
                
                console.log("Application rejected successfully");
            } catch (error) {
                console.error("Error rejecting application:", error);
                alert("Failed to reject application. Please try again.");
            }
        }
    };

    const handleViewDetails = (application: ApplyForm) => setSelectedApplication(application);
    const handleClosePopUp = () => setSelectedApplication(null);
  
    return (
      <>
        <div className="absolute"><Header_Web /></div>
        <div className="min-h-screen w-[100%] flex flex-row items-center justify-center bg-gradient-to-br from-black via-purple-950 to-violet-900 overflow-hidden">
          <div className="min-h-screen w-[30%] flex flex-col justify-center items-center p-10">
            <div className="flex flex-col items-start justify-start gap-8">
              <Heading size="lg" textAlign="center" color="white" fontFamily="monospace">Available Applications</Heading>
              
              {/* Job Selection Dropdown */}
              <div className="w-full">
                <Text color="white" fontSize="sm" mb={2}>Select Job:</Text>
                <Select
                  placeholder="Choose a job to view applications"
                  textColor={"whitesmoke"}
                  value={currentJob?.id || ''}
                  onChange={(e) => {
                    if (e.target.value) {
                      setCurrentJob(e.target.value);
                    }
                  }}
                  className="bg-white/10 text-white border-white/20"
                  _placeholder={{ color: "whiteAlpha.700" }}
                >
                  {jobs && jobs.map((job) => (
                    <option key={job.id} value={job.id} style={{ backgroundColor: '#2D3748', color: 'white' }}>
                      {job.courseCode} - {job.courseName}
                    </option>
                  ))}
                </Select>
              </div>

              <Text textAlign="center" p={6} fontFamily="monospace" border="2px solid rgba(255, 255, 255, 0.2)" rounded="xl" color="white" className="backdrop-blur-sm bg-white/10">
                Review and manage applications for your courses.
              </Text>

              {/* Application Status */}
              {currentJob && (
                <div className="w-full">
                  <Text color="white" fontSize="sm" textAlign="center">
                    Selected: {currentJob.courseCode} - {currentJob.courseName}
                  </Text>
                  <Text color="gray.300" fontSize="xs" textAlign="center">
                    {filteredApplications.length} pending application(s)
                  </Text>
                </div>
              )}

              {/* Updated Search and Filter Section */}
              <div className="w-full space-y-4">
                <VStack spacing={4} align="stretch">
                  <Text color="white" fontSize="md" fontWeight="bold">Search Filters</Text>
                  
                  {/* Course Name Search */}
                  <div>
                    <Text color="white" fontSize="sm" mb={2}>Course Name:</Text>
                    <Input
                      placeholder="Search by course name..."
                      textColor={"whitesmoke"}
                      value={courseNameSearch}
                      onChange={(e) => setCourseNameSearch(e.target.value)}
                      className="bg-white/10 text-white border-white/20"
                      _placeholder={{ color: "whiteAlpha.700" }}
                    />
                  </div>

                  {/* Tutor Name Search */}
                  <div>
                    <Text color="white" fontSize="sm" mb={2}>Tutor Name:</Text>
                    <Input
                      placeholder="Search by tutor name..."
                      textColor={"whitesmoke"}
                      value={tutorNameSearch}
                      onChange={(e) => setTutorNameSearch(e.target.value)}
                      className="bg-white/10 text-white border-white/20"
                      _placeholder={{ color: "whiteAlpha.700" }}
                    />
                  </div>

                  {/* Skills Search */}
                  <div>
                    <Text color="white" fontSize="sm" mb={2}>Skills:</Text>
                    <Input
                      placeholder="Search by skills..."
                      textColor={"whitesmoke"}
                      value={skillsSearch}
                      onChange={(e) => setSkillsSearch(e.target.value)}
                      className="bg-white/10 text-white border-white/20"
                      _placeholder={{ color: "whiteAlpha.700" }}
                    />
                  </div>

                  {/* Availability Filter */}
                  <div>
                    <Text color="white" fontSize="sm" mb={2}>Availability:</Text>
                    <RadioGroup value={availabilityFilter} onChange={setAvailabilityFilter}>
                      <Stack direction="column" spacing={2}>
                        <Radio value="all" colorScheme="purple">
                          <Text color="white" fontSize="sm">All</Text>
                        </Radio>
                        <Radio value="fulltime" colorScheme="purple">
                          <Text color="white" fontSize="sm">Full Time</Text>
                        </Radio>
                        <Radio value="parttime" colorScheme="purple">
                          <Text color="white" fontSize="sm">Part Time</Text>
                        </Radio>
                      </Stack>
                    </RadioGroup>
                  </div>

                  {/* Grouping Options */}
                  <div>
                    <Text color="white" fontSize="sm" mb={2}>Group By:</Text>
                    <RadioGroup value={groupBy} onChange={setGroupBy}>
                      <Stack direction="column" spacing={2}>
                        <Radio value="none" colorScheme="purple">
                          <Text color="white" fontSize="sm">No Grouping</Text>
                        </Radio>
                        <Radio value="course" colorScheme="purple">
                          <Text color="white" fontSize="sm">Course Name (A-Z)</Text>
                        </Radio>
                        <Radio value="availability" colorScheme="purple">
                          <Text color="white" fontSize="sm">Availability</Text>
                        </Radio>
                      </Stack>
                    </RadioGroup>
                  </div>

                  {/* Clear All Filters Button */}
                  <Button
                    variant="outline"
                    colorScheme="purple"
                    size="sm"
                    onClick={() => {
                      setCourseNameSearch('');
                      setTutorNameSearch('');
                      setSkillsSearch('');
                      setAvailabilityFilter('all');
                      setGroupBy('none');
                    }}
                  >
                    Clear All Filters
                  </Button>
                </VStack>
              </div>
              <Button bgGradient={bgGradient} color="white" size="md" px={6} _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} transition="all 0.2s" onClick={() => setShowChart(true)}>
                      <Text fontSize="10px">VIEW CHART</Text>
                  </Button>
                  <Button 
                    bgGradient={bgGradient} 
                    color="white" 
                    size="md" 
                    px={6} 
                    _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                    transition="all 0.2s" 
                    onClick={() => setShowCreateJobModal(true)}
                  >
                    <Text fontSize="10px">ADD JOB</Text>
                  </Button>
                  <Button 
                    bgGradient={bgGradient} 
                    color="white" 
                    size="md" 
                    px={6} 
                    _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                    transition="all 0.2s" 
                    onClick={onCourseManagementOpen}
                  >
                    <Text fontSize="10px">MANAGE COURSES</Text>
                  </Button>
                  <Button 
                    bgGradient={bgGradient} 
                    color="white" 
                    size="md" 
                    px={6} 
                    _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                    transition="all 0.2s" 
                    onClick={() => router.push('/ranking-page')}
                    isDisabled={!currentJob || !currentJob.applications || currentJob.applications.filter(app => app.status === "accepted").length === 0}
                  >
                    <Text fontSize="10px">RANK ACCEPTED APPLICANTS</Text>
                  </Button>
            </div>
          </div>
          <div className="min-h-full w-[70%] overflow-y-auto p-10">
            
            <VStack spacing={4} align="center" mt={14}>
              {groupBy !== 'none' ? (
                // Render grouped applications
                Object.entries(groupedApplications).map(([groupName, applications]) => (
                  <div key={groupName} className="w-[80%]">
                    <Heading size="md" color="white" mb={4} fontFamily="monospace">
                      {groupName} ({applications.length})
                    </Heading>
                    <VStack spacing={3} align="center">
                      {applications.map((application, i) => (
                        <MotionBox 
                          key={`${groupName}-${i}`} 
                          initial={{ opacity: 0, y: 20 }} 
                          animate={{ opacity: 1, y: 0 }} 
                          transition={{ duration: 0.2, delay: i * 0.1 }} 
                          className="w-full p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
                        >
                          <div className="flex flex-row justify-between items-center">
                            <div className="flex flex-col">
                              <Text color="white" fontSize="lg" fontWeight="bold" mb={1}>
                                {application.tutor?.firstName} {application.tutor?.lastName}
                              </Text>
                              <Badge 
                                colorScheme={application.status === "pending" ? "orange" : application.status === "accepted" ? "green" : "red"} 
                                mb={2}
                              >
                                {application.status}
                              </Badge>
                              <HStack>
                                <Text color="gray.500" fontSize="xs">Course:</Text>
                                <Text color="whitesmoke" mb={1}>
                                  {application.job?.courseName}
                                </Text>
                              </HStack>
                              <HStack>
                                <Text color="gray.500" fontSize="xs">Availability:</Text>
                                <Text color="whitesmoke" mb={1} fontSize="xs">
                                  {(() => {
                                    const availability = application.availability;
                                    if (!availability) {
                                      return application.skills && application.skills.length > 3 ? 'Full Time' : 'Part Time';
                                    }
                                    const normalizedAvailability = availability.toLowerCase().replace(/\s+/g, '');
                                    if (normalizedAvailability.includes('full') || normalizedAvailability.includes('fulltime')) {
                                      return 'Full Time';
                                    } else if (normalizedAvailability.includes('part') || normalizedAvailability.includes('parttime')) {
                                      return 'Part Time';
                                    }
                                    return availability;
                                  })()}
                                </Text>
                              </HStack>
                            </div>
                            <Button 
                              bgGradient={bgGradient} 
                              color="white" 
                              size="md" 
                              px={6} 
                              _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                              transition="all 0.2s" 
                              onClick={() => handleViewDetails(application)}
                            >
                              <Text fontSize="10px">VIEW DETAILS</Text>
                            </Button>
                          </div>
                        </MotionBox>
                      ))}
                    </VStack>
                    <Divider my={6} />
                  </div>
                ))
              ) : (
                // Render ungrouped applications
                filteredApplications && filteredApplications.map((application, i) => (
                  <MotionBox 
                    key={i} 
                    initial={{ opacity: 0, y: 20 }} 
                    animate={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 0.2, delay: i * 0.1 }} 
                    className="w-[80%] p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
                  >
                    <div className="flex flex-row justify-between items-center">
                      <div className="flex flex-col">
                        <Text color="white" fontSize="lg" fontWeight="bold" mb={1}>
                          {application.tutor?.firstName} {application.tutor?.lastName}
                        </Text>
                        <Badge 
                          colorScheme={application.status === "pending" ? "orange" : application.status === "accepted" ? "green" : "red"} 
                          mb={2}
                        >
                          {application.status}
                        </Badge>
                        <HStack>
                          <Text color="gray.500" fontSize="xs">Course:</Text>
                          <Text color="whitesmoke" mb={1}>
                            {application.job?.courseName}
                          </Text>
                        </HStack>
                        <HStack>
                          <Text color="gray.500" fontSize="xs">Availability:</Text>
                          <Text color="whitesmoke" mb={1} fontSize="xs">
                            {(() => {
                              const availability = application.availability;
                              if (!availability) {
                                return application.skills && application.skills.length > 3 ? 'Full Time' : 'Part Time';
                              }
                              const normalizedAvailability = availability.toLowerCase().replace(/\s+/g, '');
                              if (normalizedAvailability.includes('full') || normalizedAvailability.includes('fulltime')) {
                                return 'Full Time';
                              } else if (normalizedAvailability.includes('part') || normalizedAvailability.includes('parttime')) {
                                return 'Part Time';
                              }
                              return availability;
                            })()}
                          </Text>
                        </HStack>
                      </div>
                      <Button 
                        bgGradient={bgGradient} 
                        color="white" 
                        size="md" 
                        px={6} 
                        _hover={{ transform: "translateY(-2px)", boxShadow: "0 4px 20px rgba(128, 0, 128, 0.4)" }} 
                        transition="all 0.2s" 
                        onClick={() => handleViewDetails(application)}
                      >
                        <Text fontSize="10px">VIEW DETAILS</Text>
                      </Button>
                    </div>
                  </MotionBox>
                ))
              )}
              
              {filteredApplications.length === 0 && (
                <Box className="w-[80%] p-8 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10">
                  <Text color="white" textAlign="center" fontSize="lg">
                    No applications match your current filters
                  </Text>
                  <Text color="gray.400" textAlign="center" fontSize="sm" mt={2}>
                    Try adjusting your search criteria or clearing filters
                  </Text>
                </Box>
              )}
            </VStack>
          </div>
  
          {selectedApplication && (
            <div className="fixed inset-0 flex items-center justify-center z-1">
              <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={handleClosePopUp} />
              <div className="relative bg-gradient-to-br from-gray-800 to-purple-900 p-8 rounded-xl w-[500px] border border-white/20 shadow-xl max-h-[80vh] overflow-y-auto">
                <div className="flex justify-between items-start mb-4">
                  <Text fontSize="xl" textColor="white" mb={2} className="font-bold">{selectedApplication.tutor?.firstName} {selectedApplication.tutor?.lastName}</Text>
                  <Button onClick={handleClosePopUp} bgColor="transparent" className="text-white/70" _hover={{ bgColor: "transparent", textColor: "red" }}>Close</Button>
                </div>
                
                <div className="space-y-4">
                  {/* Email */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Email</Text>
                    <Text textColor="white" fontSize="md">{selectedApplication.email}</Text>
                  </div>

                  {/* Course */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Course</Text>
                    <Text textColor="white" fontSize="md">{selectedApplication.job?.courseCode} - {selectedApplication.job?.courseName}</Text>
                  </div>

                  {/* Description */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Description</Text>
                    <Text textColor="white">{selectedApplication.description}</Text>
                  </div>

                  {/* Status */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Status</Text>
                    <Badge colorScheme={selectedApplication.status === "pending" ? "orange" : selectedApplication.status === "accepted" ? "green" : "red"}>{selectedApplication.status}</Badge>
                  </div>

                  {/* Skills */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Skills</Text>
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

                  {/* Academic Credentials */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Academic Credentials</Text>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {selectedApplication.academicCredentials && selectedApplication.academicCredentials.length > 0 ? (
                        selectedApplication.academicCredentials.map((credential: string, index: number) => (
                          <Badge key={index} colorScheme="blue" variant="solid">{credential}</Badge>
                        ))
                      ) : (
                        <Text className="text-gray-500" fontSize="sm">No academic credentials listed</Text>
                      )}
                    </div>
                  </div>

                  {/* Availability */}
                  <div>
                    <Text className="text-gray-300/80" fontSize="xs">Availability</Text>
                    <Text textColor="white">{selectedApplication.availability || "Not specified"}</Text>
                  </div>

                  {/* Course Experience (keeping this as it might be useful) */}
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

                  {selectedApplication?.review && (
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs">Review Comments</Text>
                      <Text textColor="white">{selectedApplication.review}</Text>
                    </div>
                  )}
                  {selectedApplication?.comments && (
                    <div>
                      <Text className="text-gray-300/80" fontSize="xs">Professor Comments</Text>
                      <Text textColor="white">{selectedApplication.comments}</Text>
                    </div>
                  )}
                  <div className="flex flex-row justify-center gap-6" >
                    <Button 
                      textAlign="center" 
                      bgGradient={bgGradient} 
                      color="white" 
                      size="md" 
                      px={6} 
                      _hover={{ bg:"green", transform: "translateY(-2px)", boxShadow: "0 4px 20px green" }} 
                      transition="all 0.2s" 
                      onClick={handleAcceptApplication}
                    >
                      <Text fontSize="10px">ACCEPT</Text>
                    </Button>
                    <Button 
                      textAlign="center" 
                      bgGradient={bgGradient} 
                      color="white" 
                      size="md" 
                      px={6} 
                      _hover={{ bg: "red", transform: "translateY(-2px)", boxShadow: "0 4px 20px red" }} 
                      transition="all 0.2s" 
                      onClick={handleRejectApplication}
                    >
                      <Text fontSize="10px">REJECT</Text>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {showChart && (
            <div className="fixed inset-0 flex items-center justify-center z-50">
              <div
                className="fixed inset-0 bg-black/30 backdrop-blur-sm"
                onClick={() => setShowChart(false)}
              />
              <div className="relative bg-gradient-to-br from-gray-800 to-purple-900 p-5 rounded-xl w-[600px] border border-white/20 shadow-xl">
                <div className="flex justify-between items-center mb-4">
                  <Heading size="lg" className="text-white">
                    Application Chart
                  </Heading>
                  <Button
                    onClick={() => setShowChart(false)}
                    bgColor="transparent"
                    className="text-white/70"
                    _hover={{ bgColor: "transparent", textColor: "red" }}
                  >
                    Close
                  </Button>
                </div>
                <div className="bg-white rounded-xl">
                  <BarChart applicants={applicationMap} />
                </div>
              </div>
            </div>
          )}
          
          <CreateJobModal 
            isOpen={showCreateJobModal} 
            onClose={() => setShowCreateJobModal(false)} 
          />
          
          <CourseManagementModal 
            isOpen={isCourseManagementOpen} 
            onClose={onCourseManagementClose} 
          />
        </div>
      </>
    );
  }
