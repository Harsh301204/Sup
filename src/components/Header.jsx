// import React from 'react'
// import { Link as RouterLink } from 'react-router-dom'
// import { HStack, Link, Text, Box } from '@chakra-ui/react'


// export default function Header(){
// return (
// <Box as="header" py={6} px={4}>
// <HStack spacing={6} justify="center">
// <Link as={RouterLink} to="/" _hover={{ textDecoration: 'none' }}>
// <Text fontWeight="bold" fontSize="xl">Happy Birthday</Text>
// </Link>
// <Link as={RouterLink} to="/surprise">Surprise</Link>
// </HStack>
// </Box>
// )
// }


import React from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { HStack, Link, Text, Box } from '@chakra-ui/react'
import { motion } from 'framer-motion'

const MotionText = motion(Text)

export default function Header() {
  return (
    <Box as="header" py={6} px={4}>
      <HStack spacing={8} justify="center">
        <Link as={RouterLink} to="/" _hover={{ textDecoration: 'none' }}>
          <MotionText
            fontWeight="bold"
            fontSize="2xl"
            color="pink.400"
            animate={{ y: [0, -5, 0] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            whileHover={{ scale: 1.1, textShadow: '0 0 8px pink' }}
          >
            🎈 Happy Birthday
          </MotionText>
        </Link>

        <Link
          as={RouterLink}
          to="/surprise"
          fontWeight="semibold"
          color="purple.500"
          _hover={{ textDecoration: 'none' }}
        >
          <motion.span
            whileHover={{ scale: 1.1, color: '#d53f8c', textShadow: '0 0 8px #ffb6c1' }}
          >
            Surprise 🎁
          </motion.span>
        </Link>
      </HStack>
    </Box>
  )
}
