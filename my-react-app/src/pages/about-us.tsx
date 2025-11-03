import { Box, Text, VStack, Heading, HStack, Image } from "@chakra-ui/react";
import { motion } from "framer-motion";
import Header_Web from "@/components/header";

const MotionBox = motion(Box);

export default function AboutUs() {
  const teamMembers = [
    {
      name: "Collin Ng",
      role: "Developer",
      image: "/Collin.jpg", 
    },
    {
      name: "Praktyash Basel",
      role: "Developer",
      image: "/Praktyash.jpg",
    },
  ];

  return (
    <>
      <div className="absolute"><Header_Web /></div>
      <div className="min-h-screen w-[100%] flex flex-col items-center justify-center bg-gradient-to-br from-black via-purple-950 to-violet-900 overflow-hidden p-10">
        <div className="w-[80%] max-w-4xl">
          <VStack spacing={8} align="center">
            <Heading size="2xl" textAlign="center" color="white" fontFamily="monospace">
              About Us
            </Heading>
            
            <Text textAlign="center" p={6} fontFamily="monospace" border="2px solid rgba(255, 255, 255, 0.2)" rounded="xl" color="white" className="backdrop-blur-sm bg-white/10">
              Welcome to our Teaching Assistant Management System. Our platform streamlines the process of managing teaching assistant applications and assignments for university courses.
            </Text>

            <div className="w-full">
              <Heading size="lg" textAlign="center" color="white" fontFamily="monospace" mb={6}>
                Our Team
              </Heading>
              <HStack spacing={8} justify="center" wrap="wrap">
                {teamMembers.map((member, index) => (
                  <MotionBox
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.2 }}
                    className="w-[250px] p-6 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300"
                  >
                    <VStack spacing={4}>
                      <Box className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20">
                        <Image
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover"
                        />
                      </Box>
                      <Text color="white" fontSize="xl" fontWeight="bold">
                        {member.name}
                      </Text>
                      <Text color="gray.400" fontSize="sm">
                        {member.role}
                      </Text>
                    </VStack>
                  </MotionBox>
                ))}
              </HStack>
            </div>

            <div className="w-full mt-12">
              <Heading size="lg" textAlign="center" color="white" fontFamily="monospace" mb={6}>
                Our Mission
              </Heading>
              <Text textAlign="center" p={6} fontFamily="monospace" border="2px solid rgba(255, 255, 255, 0.2)" rounded="xl" color="white" className="backdrop-blur-sm bg-white/10">
                We aim to simplify the teaching assistant management process for both professors and students. Our platform provides an efficient way to handle applications, reviews, and assignments, making the entire process more transparent and manageable.
              </Text>
            </div>

            <div className="w-full mt-12">
              <Heading size="lg" textAlign="center" color="white" fontFamily="monospace" mb={6}>
                Features
              </Heading>
              <VStack spacing={4} align="stretch">
                <MotionBox
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3 }}
                  className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10"
                >
                  <Text color="white" fontFamily="monospace">
                    • Easy application process for students
                  </Text>
                </MotionBox>
                <MotionBox
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                  className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10"
                >
                  <Text color="white" fontFamily="monospace">
                    • Streamlined review system for professors
                  </Text>
                </MotionBox>
                <MotionBox
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                  className="p-4 rounded-xl backdrop-blur-sm bg-white/5 border border-white/10"
                >
                  <Text color="white" fontFamily="monospace">
                    • Real-time updates and notifications
                  </Text>
                </MotionBox>
              </VStack>
            </div>
          </VStack>
        </div>
      </div>
    </>
  );
}
