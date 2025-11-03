import {
  Box,
  Button,
  Text,
  VStack,
  Heading,
  Textarea,
  FormControl,
  FormLabel,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  FormErrorMessage,
  RadioGroup,
  Radio,
  HStack,
  Select,
  useToast,
  Container,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { useLecturer } from "@/context/LectureContext";
import { useRouter } from "next/router";

interface Course {
  id: number;
  courseName: string;
  courseCode: string;
}

interface CreateJobModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const MotionBox = motion(Box);

export function CreateJobModal({ isOpen, onClose }: CreateJobModalProps) {
  const { createJob, courses, getCourses } = useLecturer();
  const toast = useToast();
  const [formData, setFormData] = useState({
    selectedCourseId: "",
    courseDescription: "",
    jobType: "Tutor",
  });
  const [errors, setErrors] = useState({
    selectedCourseId: "",
    courseDescription: "",
    jobType: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bgGradient = "linear(to-r, purple.500, blue.500)";

  // Fetch courses when modal opens
  useEffect(() => {
    if (isOpen) {
      getCourses();
    }
  }, [isOpen, getCourses]);

  const validateForm = () => {
    const newErrors = {
      selectedCourseId: "",
      courseDescription: "",
      jobType: "",
    };

    if (!formData.selectedCourseId) {
      newErrors.selectedCourseId = "Please select a course";
    }

    if (!formData.courseDescription.trim()) {
      newErrors.courseDescription = "Course description is required";
    } else if (formData.courseDescription.trim().length < 100) {
      newErrors.courseDescription = "Please provide a more detailed description (minimum 100 characters)";
    } else if (formData.courseDescription.length > 2000) {
      newErrors.courseDescription = "Description is too long (maximum 2000 characters)";
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== "");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (courses.length === 0) {
      toast({
        title: "No Courses Available",
        description: "You need to create and attach courses to yourself first. Please manage your courses in the Course Management section.",
        status: "warning",
        duration: 5000,
        isClosable: true,
      });
      return;
    }

    const selectedCourse = courses.find((course: Course) => course.id.toString() === formData.selectedCourseId);
    
    if (!selectedCourse) {
      toast({
        title: "Invalid Course",
        description: "Selected course not found. Please select a valid course.",
        status: "error",
        duration: 3000,
        isClosable: true,
      });
      return;
    }

    setIsSubmitting(true);

    try {
      await createJob({
        courseName: `${selectedCourse.courseName} - ${formData.jobType}`,
        courseCode: selectedCourse.courseCode,
        courseDescription: formData.courseDescription.trim(),
      });

      // Reset form
      setFormData({
        selectedCourseId: "",
        courseDescription: "",
        jobType: "Tutor",
      });
      setErrors({
        selectedCourseId: "",
        courseDescription: "",
        jobType: "",
      });

      onClose();
    } catch (error) {
      console.error("Error creating job:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (field: keyof typeof formData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error when user starts typing
    if (errors[field as keyof typeof errors]) {
      setErrors(prev => ({
        ...prev,
        [field]: ""
      }));
    }
  };

  const handleClose = () => {
    setFormData({
      selectedCourseId: "",
      courseDescription: "",
      jobType: "Tutor",
    });
    setErrors({
      selectedCourseId: "",
      courseDescription: "",
      jobType: "",
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} size="lg">
      <ModalOverlay bg="blackAlpha.600" backdropFilter="blur(10px)" />
      <ModalContent
        bg="transparent"
        border="none"
        boxShadow="none"
        maxW="500px"
      >
        <MotionBox
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.3 }}
          bg="linear-gradient(135deg, rgba(20, 20, 30, 0.95), rgba(30, 10, 50, 0.95))"
          backdropFilter="blur(20px)"
          borderRadius="xl"
          border="1px solid"
          borderColor="whiteAlpha.200"
          p={8}
        >
          <ModalHeader p={0} mb={6}>
            <Heading
              size="lg"
              color="white"
              textAlign="center"
              fontFamily="monospace"
            >
              Create New Job
            </Heading>
          </ModalHeader>

          <ModalCloseButton
            color="white"
            _hover={{ bg: "whiteAlpha.200" }}
            onClick={handleClose}
          />

          <ModalBody p={0}>
            <form onSubmit={handleSubmit}>
              <VStack spacing={6}>
                <FormControl isInvalid={!!errors.selectedCourseId}>
                  <FormLabel color="gray.300" fontSize="sm">
                    Select Course
                  </FormLabel>
                  {courses.length > 0 ? (
                    <Select
                      placeholder="Choose a course from your attached courses"
                      value={formData.selectedCourseId}
                      onChange={(e) => handleInputChange("selectedCourseId", e.target.value)}
                      bg="whiteAlpha.100"
                      border="1px solid"
                      borderColor="whiteAlpha.300"
                      color="white"
                      _hover={{ borderColor: "whiteAlpha.400" }}
                      _focus={{ borderColor: "purple.300", boxShadow: "0 0 0 1px purple.300" }}
                    >
                      {courses.map((course: Course) => (
                        <option key={course.id} value={course.id.toString()} style={{ backgroundColor: "#2D3748", color: "white" }}>
                          {course.courseCode} - {course.courseName}
                        </option>
                      ))}
                    </Select>
                  ) : (
                    <Alert status="warning" bg="orange.500" color="white" borderRadius="md">
                      <AlertIcon />
                      <Box>
                        <AlertTitle>No Courses Available!</AlertTitle>
                        <AlertDescription>
                          You need to create and attach courses to yourself first. Please use the &quot;MANAGE COURSES&quot; button to add courses.
                        </AlertDescription>
                      </Box>
                    </Alert>
                  )}
                  <FormErrorMessage color="red.300">{errors.selectedCourseId}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.jobType}>
                  <FormLabel color="gray.300" fontSize="sm">
                    Job Type
                  </FormLabel>
                  <RadioGroup
                    value={formData.jobType}
                    onChange={(value) => handleInputChange("jobType", value)}
                  >
                    <HStack spacing={4}>
                      <Radio value="Tutor" color="white" colorScheme="purple">
                        <Text color="white">Tutor</Text>
                      </Radio>
                      <Radio value="Teaching Assistant" color="white" colorScheme="purple">
                        <Text color="white">Teaching Assistant</Text>
                      </Radio>
                    </HStack>
                  </RadioGroup>
                  <FormErrorMessage color="red.300">{errors.jobType}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.courseDescription}>
                  <FormLabel color="gray.300" fontSize="sm">
                    Course Description & Job Details
                  </FormLabel>
                  <Text fontSize="xs" color="gray.400" mb={2} fontFamily="monospace">
                    Provide a comprehensive description including course objectives, responsibilities, requirements, and session details. This will be displayed to potential applicants.
                  </Text>
                  <Textarea
                    value={formData.courseDescription}
                    onChange={(e) => handleInputChange("courseDescription", e.target.value)}
                    placeholder={`Example:
This position involves assisting with COSC2511 Full Stack Development course.

RESPONSIBILITIES:
• Conduct tutorial sessions (2 hours/week)
• Assist students with coding assignments and projects
• Grade assignments and provide constructive feedback
• Hold office hours for student consultations

REQUIREMENTS:
• Strong knowledge of JavaScript, React, Node.js
• Previous teaching or tutoring experience preferred
• Excellent communication skills
• Available for tutorial sessions on weekdays

COURSE OBJECTIVES:
Students will learn modern web development using the MERN stack, building full-stack applications from scratch, and implementing best practices in software development.

SESSION TYPE: Lecture-based tutorials with hands-on lab components
DURATION: Full semester (12 weeks)
COMPENSATION: $25/hour

Note: Include "LAB" or "PRAC" in course code/name for lab sessions, otherwise defaults to lecture format.`}
                    rows={12}
                    bg="whiteAlpha.100"
                    border="1px solid"
                    borderColor="whiteAlpha.300"
                    color="white"
                    _placeholder={{ color: "gray.500", fontSize: "xs" }}
                    _hover={{ borderColor: "whiteAlpha.400" }}
                    _focus={{ borderColor: "purple.300", boxShadow: "0 0 0 1px purple.300" }}
                    fontSize="sm"
                    fontFamily="monospace"
                    resize="vertical"
                  />
                  <Text fontSize="xs" color="gray.400" mt={1}>
                    {formData.courseDescription.length}/2000 characters
                  </Text>
                  <FormErrorMessage color="red.300">{errors.courseDescription}</FormErrorMessage>
                </FormControl>

                <HStack spacing={4} w="full">
                  <Button
                    type="button"
                    onClick={handleClose}
                    flex={1}
                    bg="whiteAlpha.200"
                    color="white"
                    _hover={{ bg: "whiteAlpha.300" }}
                    _active={{ bg: "whiteAlpha.400" }}
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    flex={1}
                    bgGradient={bgGradient}
                    color="white"
                    _hover={{ 
                      bgGradient: "linear(to-r, purple.600, blue.600)",
                      transform: "translateY(-1px)"
                    }}
                    _active={{ transform: "translateY(0)" }}
                    isLoading={isSubmitting}
                    loadingText="Creating..."
                    isDisabled={courses.length === 0}
                  >
                    Create Job
                  </Button>
                </HStack>
              </VStack>
            </form>
          </ModalBody>
        </MotionBox>
      </ModalContent>
    </Modal>
  );
}

export default function CreateJobPage() {
  const router = useRouter();

  return (
    <Container maxW="container.xl" py={8}>
      <VStack spacing={8}>
        <Heading color="gray.800">Create Job</Heading>
        <Text color="gray.600">This page would contain the job creation interface.</Text>
        <Button onClick={() => router.push("/professor")} colorScheme="blue">
          Back to Dashboard
        </Button>
      </VStack>
    </Container>
  );
}
