import React from 'react';
import { Text } from '@chakra-ui/react';
import { useTutor } from '@/context/TutorContext';

const Footer = () => {
  const { jobs, applications } = useTutor();

  return (
    <footer className="bg-black py-6 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="flex flex-col space-y-2">
            <Text fontFamily="monospace" fontSize="sm" color="white" fontWeight="bold">
              TutorHub Platform
            </Text>
            <Text fontFamily="monospace" fontSize="xs" color="gray.400">
              Connecting students with qualified tutors
            </Text>
          </div>
          
          <div className="flex space-x-8">
            <div className="text-center">
              <Text fontFamily="monospace" fontSize="xs" color="gray.500" mb={1}>
                Active Jobs
              </Text>
              <Text fontFamily="monospace" fontSize="sm" color="purple.300" fontWeight="bold">
                {jobs.length}
              </Text>
            </div>
            <div className="text-center">
              <Text fontFamily="monospace" fontSize="xs" color="gray.500" mb={1}>
                Your Applications
              </Text>
              <Text fontFamily="monospace" fontSize="sm" color="cyan.300" fontWeight="bold">
                {applications?.length || 0}
              </Text>
            </div>
          </div>
          
          <div className="flex flex-col items-end space-y-2">
            <Text fontFamily="monospace" fontSize="xs" color="gray.500">
              © 2024 TutorHub
            </Text>
            <Text fontFamily="monospace" fontSize="xs" color="gray.400">
              Made with ❤️ for education
            </Text>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
