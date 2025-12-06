import React, { useEffect, useState } from 'react'
import { Box, Heading, Text, Button, VStack } from '@chakra-ui/react'
import { Link as RouterLink } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { PERSON_NAME, FROM_NAME } from '../constants.js'

const MotionHeading = motion(Heading)
const MotionText = motion(Text)
const MotionButton = motion(Button)

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(() => setShowConfetti(true), 800)
    return () => clearTimeout(timeout)
  }, [])

  return (
    <Box textAlign="center" pt={6} px={4} overflow="hidden">
      <VStack spacing={6} pt={6}>
        <MotionHeading
          size="2xl"
          animate={{ scale: [0.8, 1.1, 1], opacity: [0, 1] }}
          transition={{ duration: 1 }}
        >
          Happy Birthday, {PERSON_NAME} 🎈
        </MotionHeading>

        <MotionText
          fontSize="xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Wishing you a day filled with love, laughter and cake 🍰✨
        </MotionText>

        {/* <Text fontSize="sm" color="gray.600">From — {FROM_NAME}</Text> */}


        {/* Confetti-like floating emojis */}
        <AnimatePresence>
          {showConfetti &&
            Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{
                  y: [Math.random() * 300 + 100],
                  x: [Math.random() * 200 - 100],
                  opacity: [1, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 3 + Math.random() * 2,
                  repeat: Infinity,
                  repeatDelay: Math.random() * 2,
                }}
                style={{
                  position: 'absolute',
                  left: `${Math.random() * 100}%`,
                  top: 0,
                  fontSize: `${16 + Math.random() * 24}px`,
                  pointerEvents: 'none',
                }}
              >
                {['🎉', '🎂', '💖', '✨'][Math.floor(Math.random() * 4)]}
              </motion.div>
            ))}
        </AnimatePresence>
      </VStack>
    </Box>
  )
}


