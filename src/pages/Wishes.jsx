import React from 'react'
import { Box, VStack, Text, Heading, Container } from '@chakra-ui/react'
import { motion } from 'framer-motion'
import { PERSON_NAME } from '../constants'

const MotionBox = motion(Box)
const MotionHeading = motion(Heading)
const MotionText = motion(Text)

const messages = [
  `To ${PERSON_NAME}: May your year be full of bright moments and sweet surprises! 🌟`,
  `Cheers to you — more adventures, more smiles, more cake 🎂!`,
  `Sending hugs and warm wishes on your special day 💖.`,
]

export default function Wishes() {
  return (
    <Box position="relative" textAlign="center" py={12} overflow="hidden">
      {/* Floating background emojis (like confetti 🎉✨🎂) */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: '100vh', opacity: 0 }}
          animate={{
            y: ['100vh', '-10vh'],
            opacity: [0.8, 1, 0],
            x: [0, Math.random() * 100 - 50],
            rotate: [0, 360],
          }}
          transition={{
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
          style={{
            position: 'absolute',
            left: `${Math.random() * 100}%`,
            fontSize: `${18 + Math.random() * 20}px`,
            pointerEvents: 'none',
          }}
        >
          {['🎉', '🎂', '✨', '🎈'][Math.floor(Math.random() * 4)]}
        </motion.div>
      ))}

      {/* Wishes content */}
      <Container maxW="container.md" position="relative" zIndex={1}>
        <VStack spacing={8} align="stretch">
          <MotionHeading
            size="2xl"
            color="pink.400"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Wishes for {PERSON_NAME} 💌
          </MotionHeading>

          {messages.map((m, i) => (
            <MotionBox
              key={i}
              p={6}
              borderWidth={1}
              borderRadius="2xl"
              bg="whiteAlpha.900"
              boxShadow="md"
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.2, type: 'spring', stiffness: 120 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255,182,193,0.6)' }}
            >
              <MotionText fontSize="lg">{m}</MotionText>
            </MotionBox>
          ))}
        </VStack>
      </Container>
    </Box>
  )
}

