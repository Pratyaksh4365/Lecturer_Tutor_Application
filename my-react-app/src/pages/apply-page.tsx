import {
  Box,
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Text,
  Textarea,
  useToast,
  VStack,
  HStack,
  RadioGroup,
  Radio,
  Stack,
  Flex,
  Badge
} from "@chakra-ui/react";

import { useTutor } from "@/context/TutorContext";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/router";
import { FormEvent, useState, useEffect } from "react";
import { ApplyForm, Course } from "@/types/user";

export default function Apply() {
  const router = useRouter();
  const { currUser } = useAuth();
  const { 
    createApplication, 
    selectedJob, 
    selectedApplication,
    createOrFindCourse
  } = useTutor();
  const toast = useToast();

  const [email, setEmail] = useState<string>(currUser?.email || "");
  const [skillsList, setSkillsList] = useState<Array<string>>([]);
  const [newSkill, setNewSkill] = useState<string>("");
  const [academicCredentialsList, setAcademicCredentialsList] = useState<Array<string>>([]);
  const [newAcademicCredential, setNewAcademicCredential] = useState<string>("");
  const [selectedCourses, setSelectedCourses] = useState<Course[]>([]);
  const [newCourseName, setNewCourseName] = useState<string>("");
  const [newCourseCode, setNewCourseCode] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [availability, setAvailability] = useState<string>("part-time");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  // Validation states for course inputs
  const [courseNameError, setCourseNameError] = useState<string>("");
  const [courseCodeError, setCourseCodeError] = useState<string>("");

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

  useEffect(() => {
    if (selectedApplication) {
      setEmail(selectedApplication.email || "");
      setSkillsList(selectedApplication.skills || []);
      setAcademicCredentialsList(selectedApplication.academicCredentials || []);
      setSelectedCourses(selectedApplication.courses || []);
      setDescription(selectedApplication.description || "");
      setAvailability(selectedApplication.availability || "part-time");
    } else {
      setEmail(currUser?.email || "");
      setSkillsList([]);
      setAcademicCredentialsList([]);
      setSelectedCourses([]);
      setNewCourseName("");
      setNewCourseCode("");
      setCourseNameError("");
      setCourseCodeError("");
      setDescription("");
      setAvailability("part-time");
    }
  }, [selectedApplication, currUser?.email]);

  const isUpdating = !!selectedApplication;
  const currentJob = selectedJob || selectedApplication?.job;

  async function handleFormSubmit(event: FormEvent) {
    event.preventDefault();

    
    if (isUpdating) {
      return;
    }

    if (!currentJob) {
      toast({
        title: "No Job Selected",
        description: "Please select a job from the opportunities page first.",
        status: "error",
        duration: 5000,
        isClosable: true
      });
      return;
    }

    const applicationData: Partial<ApplyForm> = {
      email: email.trim(),
      skills: skillsList,
      academicCredentials: academicCredentialsList,
      courses: selectedCourses,
      description: description.trim(),
      status: "pending",
      availability: availability
    };

    setIsSubmitting(true);
    try {
      createApplication(applicationData);
      
      // Clear form and navigate back
      setSkillsList([]);
      setNewSkill("");
      setAcademicCredentialsList([]);
      setNewAcademicCredential("");
      setSelectedCourses([]);
      setNewCourseName("");
      setNewCourseCode("");
      setCourseNameError("");
      setCourseCodeError("");
      setDescription("");
      setAvailability("part-time");
      
      router.push("/opportunity-page");
    } catch {
      toast({
        title: "Submission Failed",
        description: "There was an error submitting your application",
        status: "error",
        duration: 5000,
        isClosable: true
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleExit() {
    router.push("/opportunity-page");
  }

  function handleAddSkill() {
    if (newSkill.trim()) {
      setSkillsList(prev => [...prev, newSkill.trim()]);
      setNewSkill("");
    }
  }

  function handleRemoveSkill(index: number) {
    setSkillsList(prev => prev.filter((_, i) => i !== index));
  }

  function handleAddAcademicCredential() {
    if (newAcademicCredential.trim()) {
      setAcademicCredentialsList(prev => [...prev, newAcademicCredential.trim()]);
      setNewAcademicCredential("");
    }
  }

  function handleRemoveAcademicCredential(index: number) {
    setAcademicCredentialsList(prev => prev.filter((_, i) => i !== index));
  }

  async function handleCreateAndAddCourse() {
    if (!newCourseName.trim() || !newCourseCode.trim()) {
      toast({
        title: "Missing Course Information",
        description: "Please enter both course name and course code",
        status: "error",
        duration: 3000,
        isClosable: true
      });
      return;
    }

    // Validate Course Code format: COSCxxxx where x is a digit 0-9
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

    // Validate Course Name format: First letter must be alphabetic
    const courseNamePattern = /^[A-Za-z]/;
    if (!courseNamePattern.test(newCourseName.trim())) {
      toast({
        title: "Invalid Course Name Format",
        description: "Course name must start with an alphabetic character (e.g., 'Full Stack')",
        status: "error",
        duration: 4000,
        isClosable: true
      });
      return;
    }

    // Check if course already exists in selected courses (prevent UI duplicates)
    const courseExists = selectedCourses.some(
      course => course.courseCode.toLowerCase() === newCourseCode.trim().toLowerCase()
    );
    
    if (courseExists) {
      toast({
        title: "Course Already Added",
        description: "This course is already in your experience list",
        status: "warning",
        duration: 3000,
        isClosable: true
      });
      return;
    }

    try {
      const courseToAdd = await createOrFindCourse(newCourseName.trim(), newCourseCode.trim());
      
      // Add course to selected courses list
      setSelectedCourses(prev => [...prev, courseToAdd]);
      
      // Clear form inputs
      setNewCourseName("");
      setNewCourseCode("");
      setCourseNameError("");
      setCourseCodeError("");
    } catch (error) {
      // Error handling is already done in the context method
      console.error('Error with course:', error);
    }
  }

  function handleRemoveCourse(courseId: number) {
    setSelectedCourses(prev => prev.filter(course => course.id !== courseId));
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-700 to-blue-900">
      <div className="w-[40%] max-h-[800px] backdrop-blur-sm bg-black/30 border rounded-4xl p-4 overflow-auto">
        <div className="flex flex-col items-center p-4">
          <div className="flex flex-row items-center justify-between">
            <div className="absolute right-10 top-9">
              <Button colorScheme="black" textColor={"red.700"} _hover={{ transform: "translateY(-2px)", color: "red" }} fontSize={"20"} onClick={handleExit} isDisabled={isSubmitting}>X</Button>
            </div>
            <div className="flex flex-row items-center justify-center">
              <Text size="sm" color="white" fontFamily="monospace" marginBottom={0} mx={1}>
                {isUpdating ? "VIEW APPLICATION" : "APPLICATION FORM"}
              </Text>
            </div>
          </div>
          <Text fontFamily="monospace" fontSize={"sm"} textAlign="center" color="gray.400" marginBottom={8} mt={7}>
            {isUpdating 
              ? "Your submitted application details" 
              : "Fill out the application form to apply for a tutoring position"
            }
          </Text>

          {/* Display current job info */}
          {currentJob && (
            <Box mb={6} p={6} bg="rgba(255, 255, 255, 0.1)" borderRadius="lg" w="80%" border="1px solid rgba(255, 255, 255, 0.2)">
              <VStack spacing={4} align="stretch">
                {/* Main Course Info */}
                <Box textAlign="center">
                  <Text fontSize="xl" color="white" fontFamily="monospace" fontWeight="bold">
                    {currentJob.courseName.split(' - ')[0] || currentJob.courseName}
                  </Text>
                  <Text fontSize="md" color="gray.300" fontFamily="monospace">
                    ({currentJob.courseCode})
                  </Text>
                </Box>

                {/* Position and Session Type */}
                <Flex justify="center" gap={3} flexWrap="wrap">
                  <Badge colorScheme="purple" fontSize="sm" px={3} py={1}>
                    Position: {currentJob.courseName.split(' - ')[1] || 'Tutor'}
                  </Badge>
                  <Badge colorScheme="blue" fontSize="sm" px={3} py={1}>
                    {(
                      currentJob.courseCode.toLowerCase().includes('lab') || 
                      currentJob.courseCode.toLowerCase().includes('prac') ||
                      currentJob.courseName.toLowerCase().includes('lab') ||
                      currentJob.courseName.toLowerCase().includes('practical')
                    ) ? 'Lab' : 'Lecture'}
                  </Badge>
                </Flex>

                {/* Lecturer Info */}
                {currentJob.lecturer && (
                  <Box textAlign="center">
                    <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                      Course Lecturer
                    </Text>
                    <Text fontSize="md" color="gray.300" fontFamily="monospace">
                      {currentJob.lecturer.firstName} {currentJob.lecturer.lastName}
                    </Text>
                  </Box>
                )}

                {/* Course Description */}
                {currentJob.courseDescription && (
                  <Box>
                    <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={2} textAlign="center">
                      Course Description
                    </Text>
                    <Text 
                      fontSize="sm" 
                      color="gray.300" 
                      fontFamily="monospace" 
                      lineHeight="1.5"
                      textAlign="left"
                      p={3}
                      bg="rgba(0, 0, 0, 0.3)"
                      borderRadius="md"
                      border="1px solid rgba(255, 255, 255, 0.1)"
                      whiteSpace="pre-wrap"
                    >
                      {currentJob.courseDescription}
                    </Text>
                  </Box>
                )}

                {/* Application Status for Updates */}
                {isUpdating && selectedApplication && (
                  <Box textAlign="center" mt={2}>
                    <Text fontSize="sm" color="gray.400" fontFamily="monospace" mb={1}>
                      Current Application Status
                    </Text>
                    <Badge 
                      colorScheme={
                        selectedApplication.status === 'accepted' ? 'green' :
                        selectedApplication.status === 'rejected' ? 'red' : 'yellow'
                      }
                      fontSize="sm" 
                      px={3} 
                      py={1}
                    >
                      {selectedApplication.status.toUpperCase()}
                    </Badge>
                  </Box>
                )}
              </VStack>
            </Box>
          )}

          <VStack spacing={4} width="80%" overflow={""}>
            <form className="w-full" onSubmit={handleFormSubmit}>
              <FormControl isRequired mb={4}>
                <FormLabel color="whitesmoke" fontSize={"md"} marginBottom={1} fontFamily="monospace">
                  Email
                </FormLabel>
                <Input 
                  type="email" 
                  height={12} 
                  border="1px solid rgba(255, 255, 255, 0.1)" 
                  bgColor="rgba(0, 0, 0, 0.4)" 
                  fontFamily="monospace" 
                  width="100%" 
                  fontSize={12} 
                  color="white" 
                  placeholder="enter your email" 
                  value={email} 
                  onChange={(e) => setEmail(e.target.value)}
                  isDisabled
                  isReadOnly={isUpdating}
                />
              </FormControl>

              <FormControl mb={4}>
                <FormLabel fontSize={"md"} textColor="whitesmoke" fontFamily={"monospace"}>
                  Description
                </FormLabel>
                <Textarea 
                  height={230} 
                  textColor={"whitesmoke"} 
                  border="1px solid rgba(255, 255, 255, 0.1)" 
                  bgColor="rgba(0, 0, 0, 0.4)" 
                  fontFamily="monospace" 
                  width="100%" 
                  fontSize={12} 
                  p={3} 
                  resize={"none"} 
                  placeholder="tell a bit about yourself..." 
                  value={description} 
                  onChange={(e) => setDescription(e.target.value)}
                  isDisabled={isSubmitting}
                  isReadOnly={isUpdating}
                />
              </FormControl>

              <FormControl mb={4}>
                <FormLabel fontSize={"md"} textColor="whitesmoke" fontFamily={"monospace"}>
                  Availability
                </FormLabel>
                <RadioGroup 
                  value={availability} 
                  onChange={setAvailability}
                  isDisabled={isSubmitting || isUpdating}
                >
                  <Stack direction="row" spacing={6}>
                    <Radio 
                      value="part-time" 
                      colorScheme="purple"
                      _focus={{ boxShadow: "none" }}
                    >
                      <Text color="whitesmoke" fontFamily="monospace" fontSize="sm">
                        Part-time
                      </Text>
                    </Radio>
                    <Radio 
                      value="full-time" 
                      colorScheme="purple"
                      _focus={{ boxShadow: "none" }}
                    >
                      <Text color="whitesmoke" fontFamily="monospace" fontSize="sm">
                        Full-time
                      </Text>
                    </Radio>
                  </Stack>
                </RadioGroup>
              </FormControl>

              <Heading fontFamily={"monospace"} size={"sm"} color={"whitesmoke"} mb={4} mt={7}>Skills</Heading>

              {!isUpdating && (
                <FormControl mb={4}>
                  <FormLabel textColor="whitesmoke" fontSize={"md"} fontFamily="monospace">
                    Add Skills
                  </FormLabel>
                  <Box display="flex" gap={2}>
                    <Input 
                      type="text" 
                      height={12} 
                      border="1px solid rgba(255, 255, 255, 0.1)" 
                      bgColor="rgba(0, 0, 0, 0.4)" 
                      fontFamily="monospace" 
                      fontSize={12} 
                      color="white" 
                      placeholder="enter your skills" 
                      value={newSkill} 
                      onChange={(e) => setNewSkill(e.target.value)}
                      isDisabled={isSubmitting}
                    />
                    <Button size={"md"} colorScheme="blue" onClick={handleAddSkill} isDisabled={isSubmitting}>ADD</Button>
                  </Box>
                </FormControl>
              )}

              {skillsList.length > 0 && (
                <Box mb={6}>
                  <Text fontSize={"sm"} color="whitesmoke" fontFamily="monospace" mb={2}>Your Skills:</Text>
                  {skillsList.map((skill, index) => (
                    <Box key={index} border={"1px"} borderColor={"gray.600"} mb={2} p={3} rounded={"md"} display="flex" justifyContent="space-between" alignItems="center">
                      <Text color="whitesmoke" fontSize="sm">{skill}</Text>
                      {!isUpdating && (
                        <Button size={"sm"} colorScheme="red" onClick={() => handleRemoveSkill(index)} isDisabled={isSubmitting}>Remove</Button>
                      )}
                    </Box>
                  ))}
                </Box>
              )}

              <Heading fontFamily={"monospace"} size={"sm"} color={"whitesmoke"} mb={4} mt={7}>Academic Credentials</Heading>

              {!isUpdating && (
                <FormControl mb={4}>
                  <FormLabel textColor="whitesmoke" fontSize={"md"} fontFamily="monospace">
                    Add Academic Credentials
                  </FormLabel>
                  <Box display="flex" gap={2}>
                    <Input 
                      type="text" 
                      height={12} 
                      border="1px solid rgba(255, 255, 255, 0.1)" 
                      bgColor="rgba(0, 0, 0, 0.4)" 
                      fontFamily="monospace" 
                      fontSize={12} 
                      color="white" 
                      placeholder="enter your academic credentials" 
                      value={newAcademicCredential} 
                      onChange={(e) => setNewAcademicCredential(e.target.value)}
                      isDisabled={isSubmitting}
                    />
                    <Button size={"md"} colorScheme="green" onClick={handleAddAcademicCredential} isDisabled={isSubmitting}>ADD</Button>
                  </Box>
                </FormControl>
              )}

              {academicCredentialsList.length > 0 && (
                <Box mb={6}>
                  <Text fontSize={"sm"} color="whitesmoke" fontFamily="monospace" mb={2}>Your Academic Credentials:</Text>
                  {academicCredentialsList.map((credential, index) => (
                    <Box key={index} border={"1px"} borderColor={"gray.600"} mb={2} p={3} rounded={"md"} display="flex" justifyContent="space-between" alignItems="center">
                      <Text color="whitesmoke" fontSize="sm">{credential}</Text>
                      {!isUpdating && (
                        <Button size={"sm"} colorScheme="red" onClick={() => handleRemoveAcademicCredential(index)} isDisabled={isSubmitting}>Remove</Button>
                      )}
                    </Box>
                  ))}
                </Box>
              )}

              <Heading fontFamily={"monospace"} size={"sm"} color={"whitesmoke"} mb={4} mt={7}>Course Experience</Heading>

              {!isUpdating && (
                <FormControl mb={4}>
                  <FormLabel textColor="whitesmoke" fontSize={"md"} fontFamily="monospace">
                    Add Course Experience
                  </FormLabel>
                  <VStack spacing={3} align="stretch">
                    <div>
                      <Input 
                        placeholder="Course Name (e.g., Full Stack Development)"
                        value={newCourseName}
                        onChange={(e) => {
                          setNewCourseName(e.target.value);
                          validateCourseName(e.target.value);
                        }}
                        isDisabled={isSubmitting}
                        bgColor="rgba(0, 0, 0, 0.4)" 
                        border={courseNameError ? "1px solid red" : "1px solid rgba(255, 255, 255, 0.1)"}
                        color="white"
                        fontFamily="monospace"
                        fontSize={12}
                        _focus={{
                          borderColor: courseNameError ? "red.400" : "blue.400",
                          boxShadow: courseNameError ? "0 0 0 1px red" : "0 0 0 1px blue"
                        }}
                      />
                      {courseNameError && (
                        <Text color="red.400" fontSize="xs" mt={1} fontFamily="monospace">
                          {courseNameError}
                        </Text>
                      )}
                    </div>
                    <HStack spacing={2} align="flex-start">
                      <div style={{ flex: 1 }}>
                        <Input 
                          placeholder="Course Code (e.g., COSC2511)"
                          value={newCourseCode}
                          onChange={(e) => {
                            setNewCourseCode(e.target.value);
                            validateCourseCode(e.target.value);
                          }}
                          isDisabled={isSubmitting}
                          bgColor="rgba(0, 0, 0, 0.4)" 
                          border={courseCodeError ? "1px solid red" : "1px solid rgba(255, 255, 255, 0.1)"}
                          color="white"
                          fontFamily="monospace"
                          fontSize={12}
                          _focus={{
                            borderColor: courseCodeError ? "red.400" : "blue.400",
                            boxShadow: courseCodeError ? "0 0 0 1px red" : "0 0 0 1px blue"
                          }}
                        />
                        {courseCodeError && (
                          <Text color="red.400" fontSize="xs" mt={1} fontFamily="monospace">
                            {courseCodeError}
                          </Text>
                        )}
                      </div>
                      <Button 
                        size={"md"} 
                        colorScheme="blue" 
                        onClick={handleCreateAndAddCourse} 
                        isDisabled={isSubmitting || !newCourseName.trim() || !newCourseCode.trim() || courseNameError !== "" || courseCodeError !== ""}
                        mt={courseCodeError ? "6" : "0"}
                      >
                        ADD
                      </Button>
                    </HStack>
                  </VStack>
                </FormControl>
              )}

              {selectedCourses.length > 0 && (
                <Box mb={6}>
                  <Text fontSize={"sm"} color="whitesmoke" fontFamily="monospace" mb={2}>Your Course Experience:</Text>
                  {selectedCourses.map((course, index) => (
                    <Box key={index} border={"1px"} borderColor={"gray.600"} mb={2} p={3} rounded={"md"} display="flex" justifyContent="space-between" alignItems="center">
                      <Text color="whitesmoke" fontSize="sm">{course.courseName} ({course.courseCode})</Text>
                      {!isUpdating && (
                        <Button size={"sm"} colorScheme="red" onClick={() => handleRemoveCourse(course.id)} isDisabled={isSubmitting}>Remove</Button>
                      )}
                    </Box>
                  ))}
                </Box>
              )}

              {!isUpdating && (
                <Button 
                  w={"100%"} 
                  colorScheme="purple" 
                  size="lg" 
                  mt={8} 
                  type="submit" 
                  isLoading={isSubmitting}
                  loadingText="Submitting..."
                  isDisabled={isSubmitting}
                >
                  Submit Application
                </Button>
              )}
            </form>
          </VStack>
        </div>
      </div>
    </div>
  );
}


