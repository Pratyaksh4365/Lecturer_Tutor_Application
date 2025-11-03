import { useAuth } from "@/context/AuthContext";
import { Heading, Text } from "@chakra-ui/react";
import Link from "next/link";

export default function Header_Web() {
  const { currUser, userType, logout } = useAuth();

  return (
    <>
      <div className="bg-black h-[20%] min-w-screen py-3">
        <div className="bg-white/3 backdrop-blur-none min-h-[4rem] flex flex-row justify-between items-center">
          <div>
            <Heading
              fontSize={"20"}
              color="gray.400"
              ml={"10"}
              cursor="pointer"
              boxShadow="0px 2px 1px rgba(128, 0, 128, 0.8)"
              _hover={{ color: "purple.400" }}
              transition="color 0.3s ease"
            >
              <Link href={userType === 'tutor' ? "/opportunity-page": "/professor" }>WELCOME TO TEACH TEAM</Link>
            </Heading>
          </div>
            
            <Text
              color="gray.400"
              cursor="default"
              fontSize="md"
              _hover={{
                color: "purple.400",
                boxShadow: "0px 2px 1px rgba(128, 0, 128, 0.2)",
              }}
              transition="color 0.3s ease, text-decoration 0.5s ease"
              fontFamily="monospace"
              ml={"10"}
            >
              Welcome, {currUser?.firstName || "User"}
            </Text>
          
          <Text
            color="gray.400"
            fontSize="md"
            cursor="pointer"
            _hover={{
              color: "purple.400",
              boxShadow: "0px 2px 1px rgba(128, 0, 128, 0.2)",
            }}
            transition="color 0.3s ease"
            fontFamily="monospace"
          >
            <Link href="/about-us">ABOUT US</Link>
          </Text>
          <Text
            color="gray.400"
            fontSize="md"
            cursor="pointer"
            _hover={{
              color: "purple.400",
              boxShadow: "0px 2px 1px rgba(128, 0, 128, 0.2)",
            }}
            transition="color 0.3s ease"
            fontFamily="monospace"
          >
            <Link href="/how-to-use">HOW TO USE</Link>
          </Text>

          {userType === 'tutor' ? (
            <>
              <Text
                color="gray.400"
                fontSize="md"
                cursor="pointer"
                _hover={{
                  color: "purple.400",
                  boxShadow: "0px 2px 1px rgba(128, 0, 128, 0.2)",
                }}
                transition="color 0.3s ease"
                fontFamily="monospace"
              >
                <Link href="/status-page">STATUS</Link>
              </Text>
            </>
          ) : (
            <>
              <Text
                color="gray.400"
                fontSize="md"
                cursor="pointer"
                _hover={{
                  color: "purple.400",
                  boxShadow: "0px 2px 1px rgba(128, 0, 128, 0.2)",
                }}
                transition="color 0.3s ease"
                fontFamily="monospace"
              >
                <Link href="/ranking-page">RANK APPLICANTS</Link>
              </Text>
            </>
          )}

          <Text
            color="red"
            fontSize="md"
            cursor="pointer"
            _hover={{
              transform: "translateY(-2px)",
              color: "red",
            }}
            transition="all 0.2s ease"
            fontFamily="monospace"
            onClick={logout}
            mr={"8"}
          >
            LOGOUT
          </Text>
        </div>
      </div>
    </>
  );
}
