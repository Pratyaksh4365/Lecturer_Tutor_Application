import {
  Button,
  FormControl,
  FormLabel,
  Heading,
  Input,
  Text,
  VStack,
  HStack,
} from "@chakra-ui/react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Head from "next/head";

type LoginType = 'tutor' | 'lecturer' | null;

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [loginType, setLoginType] = useState<LoginType>(null);
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password, loginType!);
    } catch (error) {
      console.error("Login error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBackToSelection = () => {
    setLoginType(null);
    setEmail("");
    setPassword("");
  };

  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return (
    <>
      <Head>
        <title>Login - Auth</title>
        <meta name="description" content="Login to the authentication demo" />
      </Head>

      <div className="min-h-screen min-w-screen flex flex-row justify-center items-center bg-gradient-to-br from-black via-purple-900 to-indigo-800 p-20">
        <div className="min-w-[35%] min-h-[300px] backdrop-blur-2xl bg-black/30 p-7 rounded-xl">
          {!loginType ? (
            // User type selection screen
            <>
              <Heading textAlign={"center"} textColor={"whitesmoke"} size={"lg"} fontFamily={"monospace"}>
                CHOOSE LOGIN TYPE
              </Heading>
              
              <VStack spacing={6} mt={12}>
                <Button
                  colorScheme="purple"
                  size="lg"
                  width="60%"
                  height="60px"
                  fontFamily="monospace"
                  fontSize="lg"
                  onClick={() => setLoginType('tutor')}
                  _hover={{ transform: 'scale(1.05)', transition: 'all 0.2s' }}
                >
                  Tutor Login
                </Button>
                
                <Button
                  colorScheme="blue"
                  size="lg"
                  width="60%"
                  height="60px"
                  fontFamily="monospace"
                  fontSize="lg"
                  onClick={() => setLoginType('lecturer')}
                  _hover={{ transform: 'scale(1.05)', transition: 'all 0.2s' }}
                >
                  Lecturer Login
                </Button>
              </VStack>
            </>
          ) : (
            // Login form screen
            <>
              <HStack justify="space-between" align="center" mb={4}>
                <Button
                  variant="ghost"
                  color="white"
                  fontFamily="monospace"
                  size="sm"
                  onClick={handleBackToSelection}
                  _hover={{ bg: 'rgba(255, 255, 255, 0.1)' }}
                >
                  ← Back
                </Button>
                <Heading textAlign={"center"} textColor={"whitesmoke"} size={"lg"} fontFamily={"monospace"}>
                  {loginType === 'tutor' ? 'TUTOR LOGIN' : 'LECTURER LOGIN'}
                </Heading>
                <div style={{ width: '60px' }}></div> {/* Spacer for alignment */}
              </HStack>

              <VStack>
                <form onSubmit={handleSubmit} className="w-[80%] mt-7">
                  <FormControl>
                    <FormLabel color={"whitesmoke"} fontFamily={"monospace"} fontSize={"lg"}>
                      Email
                    </FormLabel>
                    <Input
                      type="email"
                      height={12}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      border="1px solid rgba(255, 255, 255, 0.1)"
                      bgColor="rgba(0, 0, 0, 0.4)"
                      fontFamily="monospace"
                      width="100%"
                      fontSize={12}
                      color="white"
                      placeholder={`Enter your ${loginType} email`}
                    />
                  </FormControl>

                  <FormControl>
                    <FormLabel color={"whitesmoke"} fontFamily={"monospace"} fontSize={"lg"} mt={6}>
                      Password
                    </FormLabel>
                    <Input
                      type="password"
                      height={12}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      border="1px solid rgba(255, 255, 255, 0.1)"
                      bgColor="rgba(0, 0, 0, 0.4)"
                      fontFamily="monospace"
                      width="100%"
                      fontSize={12}
                      color="white"
                      placeholder="Enter your password"
                    />
                  </FormControl>

                  {/* Password Strength Checker */}
                  {password && (
                    <div className="flex flex-col justify-start items-start w-[100%] mt-2 space-y-1">
                      <Text color={hasUppercase ? "green.300" : "red.400"} fontSize="xs" fontFamily="monospace">
                        {hasUppercase ? "✔" : "✘"} At least one uppercase letter
                      </Text>
                      <Text color={hasNumber ? "green.300" : "red.400"} fontSize="xs" fontFamily="monospace">
                        {hasNumber ? "✔" : "✘"} At least one number
                      </Text>
                      <Text color={hasSpecialChar ? "green.300" : "red.400"} fontSize="xs" fontFamily="monospace">
                        {hasSpecialChar ? "✔" : "✘"} At least one special character
                      </Text>
                    </div>
                  )}

                  <Button
                    type="submit"
                    colorScheme={loginType === 'tutor' ? 'purple' : 'blue'}
                    mt={6}
                    width="100%"
                    fontFamily="monospace"
                    isLoading={isLoading}
                  >
                    Login as {loginType === 'tutor' ? 'Tutor' : 'Lecturer'}
                  </Button>
                </form>
              </VStack>
            </>
          )}
        </div>
      </div>
    </>
  );
}
