import {
  Box, Button, Checkbox, FormControl, FormLabel, Heading, HStack, Input, Text, VStack, useToast,
} from "@chakra-ui/react";
import { FormEvent, useState } from "react";
import { useRouter } from "next/router";
import axios from "axios";

export default function SignUp() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isTutor, setIsTutor] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const toast = useToast();

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setIsLoading(true);

    // Check if passwords match
    if (password !== confirmPassword) {
      toast({
        title: "Password mismatch.",
        description: "Password and confirm password must match exactly.",
        status: "error",
        duration: 5000,
        isClosable: true,
      });
      setIsLoading(false);
      return;
    }

    try {
      await axios.post("http://localhost:3001/api/auth/signup", {
        firstName,
        lastName,
        email,
        password,
        isTutor
      });

      toast({
        title: "Account created.",
        description: "You can now log in with your credentials.",
        status: "success",
        duration: 5000,
        isClosable: true,
      });

      router.push("/login");
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Something went wrong.";
      toast({
        title: "Error creating account.",
        description: errorMessage,
        status: "error",
        duration: 5000,
        isClosable: true,
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="min-h-screen min-w-screen bg-indigo-950 flex items-center justify-center font-mono">
      <div className="h-130 w-180 bg-black border-0 rounded-xl grid grid-cols-[0.4fr_1fr]">
        <div className="h-130 w-70 bg-purple-700 rounded-bl-xl rounded-tl-xl flex flex-col justify-center items-center">
          <Heading size="md" fontFamily="monospace" color="whitesmoke" marginBottom={12}>WELCOME!</Heading>
          <Text fontFamily="monospace" fontSize={14} textAlign="center" textColor="whitesmoke">
            This website is part of Assignment-1 of Full Stack Development Course
          </Text>
        </div>
        <div className="h-130 w-110 flex flex-col items-center">
          <Box padding={8} marginBottom={6}>
            <Heading textColor="whitesmoke" fontFamily="monospace" textAlign="center" size="md">SIGN-UP</Heading>
          </Box>
          <VStack spacing={4}>
            <form onSubmit={handleSubmit} className="w-full">
              <HStack gap="4">
                <FormControl isRequired>
                  <FormLabel textColor="gray.300" fontSize={10} marginBottom={0} fontFamily="monospace">Firstname</FormLabel>
                  <Input 
                    type="text" 
                    height={7} 
                    border="none" 
                    bgColor="gray.900" 
                    fontFamily="monospace" 
                    width={160} 
                    fontSize={10} 
                    color="whitesmoke" 
                    placeholder="enter your Firstname"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel textColor="gray.300" fontSize={10} marginBottom={0} fontFamily="monospace">Lastname</FormLabel>
                  <Input 
                    type="text" 
                    height={7} 
                    border="none" 
                    bgColor="gray.900" 
                    fontFamily="monospace" 
                    width={160} 
                    fontSize={10} 
                    color="whitesmoke" 
                    placeholder="enter your Lastname"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                  />
                </FormControl>
              </HStack>
              <FormControl isRequired marginTop={4}>
                <FormLabel textColor="gray.300" fontSize={10} marginBottom={0} fontFamily="monospace">Email</FormLabel>
                <Input 
                  type="email" 
                  height={7} 
                  border="none" 
                  bgColor="gray.900" 
                  fontFamily="monospace" 
                  fontSize={10} 
                  color="whitesmoke" 
                  placeholder="enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired marginTop={4}>
                <FormLabel textColor="gray.300" fontSize={10} marginBottom={0} fontFamily="monospace">Password</FormLabel>
                <Input 
                  type="password" 
                  height={7} 
                  border="none" 
                  bgColor="gray.900" 
                  fontFamily="monospace" 
                  fontSize={10} 
                  color="whitesmoke" 
                  placeholder="enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </FormControl>
              <FormControl isRequired marginTop={4}>
                <FormLabel textColor="gray.300" fontSize={10} marginBottom={0} fontFamily="monospace">Confirm Password</FormLabel>
                <Input 
                  type="password" 
                  height={7} 
                  border="none" 
                  bgColor="gray.900" 
                  fontFamily="monospace" 
                  fontSize={10} 
                  color="whitesmoke" 
                  placeholder="confirm your password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </FormControl>
              <FormControl marginTop={4}>
                <Checkbox 
                  colorScheme="green" 
                  size="sm"
                  isChecked={isTutor}
                  onChange={(e) => setIsTutor(e.target.checked)}
                >
                  <Text marginTop={3} height={7} border="none" fontFamily="monospace" fontSize={10} color="whitesmoke">
                    Are you a tutor
                  </Text>
                </Checkbox>
              </FormControl>
              <Button 
                type="submit" 
                size="sm" 
                colorScheme="gray" 
                marginTop={4} 
                borderRadius={50} 
                marginLeft={250}
                isLoading={isLoading}
              >
                SIGN-UP
              </Button>
            </form>
          </VStack>
        </div>
      </div>
    </div>
  );
}
