// import React, { useState, useEffect } from 'react'
// import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { PERSON_NAME, FROM_NAME } from '../constants.js'

// const MotionBox = motion(Box)
// const MotionButton = motion(Button)

// export default function Surprise() {
//   const [open, setOpen] = useState(false)
//   const [hearts, setHearts] = useState([])

//   useEffect(() => {
//     if (open) {
//       const interval = setInterval(() => {
//         setHearts(prev => [
//           ...prev,
//           {
//             id: Math.random(),
//             left: Math.random() * 100,
//             size: 20 + Math.random() * 30,
//             duration: 3 + Math.random() * 2,
//             emoji: ['❤️', '💖', '💘'][Math.floor(Math.random() * 3)],
//           }
//         ])
//       }, 120)
//       setTimeout(() => clearInterval(interval), 4000)
//     }
//   }, [open])

//   return (
//     <Box position="relative" overflow="hidden" textAlign="center" py={12}>
//       <AnimatePresence>
//         {hearts.map(heart => (
//           <motion.div
//             key={heart.id}
//             initial={{ opacity: 0, y: 0 }}
//             animate={{ opacity: [0.8, 1, 0], y: -300 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: heart.duration, ease: 'easeOut' }}
//             style={{
//               position: 'absolute',
//               left: `${heart.left}%`,
//               bottom: 0,
//               fontSize: `${heart.size}px`,
//               color: 'pink',
//               pointerEvents: 'none',
//             }}
//           >
//             {heart.emoji}
//           </motion.div>
//         ))}
//       </AnimatePresence>

//       <VStack spacing={6} position="relative" zIndex={1}>
//         <Heading
//           as={motion.h1}
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//         >
//           Open your Surprise 🎁
//         </Heading>

//         {!open && (
//           <MotionButton
//             size="lg"
//             colorScheme="purple"
//             animate={{ scale: [1, 1.1, 1] }}
//             transition={{ repeat: Infinity, duration: 1.5 }}
//             whileHover={{ scale: 1.2 }}
//             whileTap={{ scale: 0.9 }}
//             onClick={() => setOpen(true)}
//           >
//             Open 💜
//           </MotionButton>
//         )}

//         <AnimatePresence>
//           {open && (
//             <MotionBox
//               key="note"
//               p={6}
//               bg="whiteAlpha.900"
//               borderRadius="2xl"
//               initial={{ scale: 0.5, opacity: 0, rotate: -10 }}
//               animate={{ scale: 1, opacity: 1, rotate: 0 }}
//               exit={{ scale: 0.5, opacity: 0 }}
//               transition={{ type: 'spring', stiffness: 100, damping: 10 }}
//               boxShadow="xl"
//             >
//               <Text fontSize="2xl" fontWeight="bold" color="pink.500">🎉 Surprise! 🎉</Text>
//               <Text mt={4} fontSize="lg">
//                 Dear {PERSON_NAME}, you are cute and beautiful more than you know 💫
//               </Text>
//               <Text mt={4} fontSize="lg">
//                 "Life can be tough, but I know you’ll conquer it — you always do. Believe in yourself like I believe in you. Happy Birthday!"
//               </Text>
//               <Text mt={2} fontStyle="italic">
//                 — {FROM_NAME}
//               </Text>
//             </MotionBox>
//           )}
//         </AnimatePresence>
//       </VStack>
//     </Box>
//   )
// }

// import React, { useState, useEffect, useRef } from "react";
// import {
//   Box,
//   Button,
//   Heading,
//   Text,
//   VStack,
//   IconButton,
//   Input,
//   useBreakpointValue,
// } from "@chakra-ui/react";
// import { CloseIcon } from "@chakra-ui/icons";
// import { motion, AnimatePresence } from "framer-motion";
// import { PERSON_NAME, FROM_NAME } from "../constants";

// const MotionBox = motion(Box);
// const MotionButton = motion(Button);

// export default function Surprise({ videoSrc = null, autoplay = false }) {
//   const [open, setOpen] = useState(false);
//   const [hearts, setHearts] = useState([]);
//   const [localVideo, setLocalVideo] = useState(null);
//   const videoRef = useRef(null);
//   const isMobile = useBreakpointValue({ base: true, md: false });

//   // create heart confetti while opened
//   useEffect(() => {
//     let interval;
//     if (open) {
//       interval = setInterval(() => {
//         setHearts((prev) => [
//           ...prev,
//           {
//             id: Math.random().toString(36).slice(2),
//             left: Math.random() * 100,
//             size: 18 + Math.random() * 36,
//             duration: 2.6 + Math.random() * 1.6,
//             emoji: ["❤️", "💖", "💘"][Math.floor(Math.random() * 3)],
//           },
//         ]);
//       }, 120);
//       // stop after a short burst so it doesn't run forever
//       setTimeout(() => clearInterval(interval), 4200);
//     }
//     return () => clearInterval(interval);
//   }, [open]);

//   // autoplay video when opened and available
//   useEffect(() => {
//     if (open && (videoSrc || localVideo) && videoRef.current) {
//       const playPromise = videoRef.current.play();
//       if (playPromise && typeof playPromise.catch === "function") {
//         playPromise.catch(() => {
//           // suppressed — browser may block autoplay with sound
//         });
//       }
//     }
//   }, [open, videoSrc, localVideo]);

//   // cleanup blob
//   useEffect(() => {
//     return () => {
//       if (localVideo && localVideo.startsWith("blob:")) URL.revokeObjectURL(localVideo);
//     };
//   }, [localVideo]);

//   function handleFile(e) {
//     const f = e.target?.files?.[0];
//     if (!f) return;
//     const url = URL.createObjectURL(f);
//     setLocalVideo(url);
//   }

//   function handleClose() {
//     setOpen(false);
//     if (videoRef.current) {
//       try {
//         videoRef.current.pause();
//         videoRef.current.currentTime = 0;
//       } catch (e) {}
//     }
//   }

//   const finalVideoSrc = localVideo || videoSrc || null;

//   return (
//     <Box position="relative" overflow="hidden" textAlign="center" py={12} px={4}>
//       {/* hearts */}
//       <AnimatePresence>
//         {hearts.map((heart) => (
//           <motion.div
//             key={heart.id}
//             initial={{ opacity: 0, y: 0, scale: 0.8 }}
//             animate={{ opacity: [0.9, 1, 0], y: -320, scale: 1.05 }}
//             exit={{ opacity: 0 }}
//             transition={{ duration: heart.duration, ease: "easeOut" }}
//             style={{
//               position: "absolute",
//               left: `${heart.left}%`,
//               bottom: 8,
//               fontSize: `${heart.size}px`,
//               pointerEvents: "none",
//               zIndex: 0,
//               textShadow: "0 4px 12px rgba(0,0,0,0.15)",
//             }}
//           >
//             {heart.emoji}
//           </motion.div>
//         ))}
//       </AnimatePresence>

//       <VStack spacing={6} position="relative" zIndex={1} maxW="3xl" mx="auto">
//         <Heading
//           as={motion.h1}
//           initial={{ opacity: 0, y: -18 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           size={isMobile ? "lg" : "xl"}
//         >
//           Open your Surprise 🎁
//         </Heading>

//         {!open && (
//           <MotionButton
//             size="lg"
//             colorScheme="purple"
//             animate={{ scale: [1, 1.06, 1] }}
//             transition={{ repeat: Infinity, duration: 1.6 }}
//             whileHover={{ scale: 1.08 }}
//             whileTap={{ scale: 0.96 }}
//             onClick={() => setOpen(true)}
//           >
//             Open 💜
//           </MotionButton>
//         )}

//         <AnimatePresence>
//           {open && (
//             <MotionBox
//               key="note"
//               p={6}
//               bg="whiteAlpha.900"
//               borderRadius="2xl"
//               initial={{ scale: 0.75, opacity: 0, rotate: -6 }}
//               animate={{ scale: 1, opacity: 1, rotate: 0 }}
//               exit={{ scale: 0.7, opacity: 0 }}
//               transition={{ type: "spring", stiffness: 110, damping: 12 }}
//               boxShadow="xl"
//               w="full"
//             >
//               <Box display="flex" justifyContent="flex-end" mb={-3}>
//                 <IconButton aria-label="close" icon={<CloseIcon />} size="sm" onClick={handleClose} />
//               </Box>

//               {/* video container inside the card */}
//               {finalVideoSrc ? (
//                 <Box mt={2} borderRadius="lg" overflow="hidden" boxShadow="md" bg="black">
//                   <video
//                     ref={videoRef}
//                     src={finalVideoSrc}
//                     controls
//                     playsInline
//                     preload="metadata"
//                     {...(autoplay ? { autoPlay: true, muted: true } : {})}
//                     style={{
//                       width: "100%",
//                       height: "auto",
//                       display: "block",
//                     }}
//                   />

//                   <Text mt={3} fontSize="md">
//                     Dear {PERSON_NAME}, enjoy your personal video 💫
//                   </Text>

//                   <Text mt={2} fontStyle="italic">
//                     — {FROM_NAME}
//                   </Text>
//                 </Box>
//               ) : (
//                 <Box>
//                   <Text fontSize="lg" fontWeight="bold" color="pink.500">
//                     🎉 Surprise! 🎉
//                   </Text>
//                   <Text mt={4} fontSize="md">
//                     No video found. Upload the personal video from your device and it will play inside the card.
//                   </Text>

//                   <Input mt={4} type="file" accept="video/*" onChange={handleFile} />

//                   <Text mt={3} fontSize="sm" color="gray.500">
//                     Tip: Place your file in <code>/public/videos/surprise.mp4</code> and pass it as <code>videoSrc="/videos/surprise.mp4"</code>.
//                   </Text>

//                   <Text mt={4} fontStyle="italic">
//                     — {FROM_NAME}
//                   </Text>
//                 </Box>
//               )}
//             </MotionBox>
//           )}
//         </AnimatePresence>
//       </VStack>
//     </Box>
//   );
// }

import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Button,
  Heading,
  Text,
  VStack,
  IconButton,
  Input,
  useBreakpointValue,
  AspectRatio,
} from "@chakra-ui/react";
import { CloseIcon } from "@chakra-ui/icons";
import { motion, AnimatePresence } from "framer-motion";
import { PERSON_NAME, FROM_NAME } from "../constants";

const MotionBox = motion(Box);
const MotionButton = motion(Button);

export default function Surprise({ videoSrc = null, autoplay = false }) {
  const [open, setOpen] = useState(false);
  const [hearts, setHearts] = useState([]);
  const [localVideo, setLocalVideo] = useState(null);
  const videoRef = useRef(null);

  // responsive visual sizing (affects max width)
  const maxWidth = useBreakpointValue({ base: "95vw", md: "800px", lg: "900px" });
  // set a safe maximum height relative to viewport so the video never overflows
  const maxHeight = useBreakpointValue({ base: "60vh", md: "70vh", lg: "75vh" });

  // hearts confetti
  useEffect(() => {
    let interval;
    if (open) {
      interval = setInterval(() => {
        setHearts((prev) => [
          ...prev,
          {
            id: Math.random().toString(36).slice(2),
            left: Math.random() * 100,
            size: 18 + Math.random() * 36,
            duration: 2.6 + Math.random() * 1.6,
            emoji: ["❤️", "💖", "💘"][Math.floor(Math.random() * 3)],
          },
        ]);
      }, 120);
      setTimeout(() => clearInterval(interval), 4200);
    }
    return () => clearInterval(interval);
  }, [open]);

  // autoplay when opened
  useEffect(() => {
    if (open && (videoSrc || localVideo) && videoRef.current) {
      const p = videoRef.current.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }, [open, videoSrc, localVideo]);

  // cleanup blob url
  useEffect(() => {
    return () => {
      if (localVideo && localVideo.startsWith("blob:")) URL.revokeObjectURL(localVideo);
    };
  }, [localVideo]);

  function handleFile(e) {
    const f = e.target?.files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setLocalVideo(url);
  }

  function handleClose() {
    setOpen(false);
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch (e) {}
    }
  }

  const finalVideoSrc = localVideo || videoSrc || null;

  return (
    // root container hides overflow so hearts never create scrollbars
    <Box position="relative" overflow="hidden" textAlign="center" py={8} px={4} minH="100vh">
      {/* hearts */}
      <AnimatePresence>
        {hearts.map((heart) => (
          <motion.div
            key={heart.id}
            initial={{ opacity: 0, y: 0, scale: 0.8 }}
            animate={{ opacity: [0.9, 1, 0], y: -320, scale: 1.05 }}
            exit={{ opacity: 0 }}
            transition={{ duration: heart.duration, ease: "easeOut" }}
            style={{
              position: "absolute",
              left: `${heart.left}%`,
              bottom: 8,
              fontSize: `${heart.size}px`,
              pointerEvents: "none",
              zIndex: 0,
              textShadow: "0 4px 12px rgba(0,0,0,0.12)",
            }}
          >
            {heart.emoji}
          </motion.div>
        ))}
      </AnimatePresence>

      <VStack spacing={6} position="relative" zIndex={1} maxW={maxWidth} mx="auto" align="stretch">
        <Heading
          as={motion.h1}
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          size="xl"
        >
          Open your Surprise 🎁
        </Heading>

        {!open && (
          <MotionButton
            size="lg"
            colorScheme="purple"
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ repeat: Infinity, duration: 1.6 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setOpen(true)}
            alignSelf="center"
          >
            Open 💜
          </MotionButton>
        )}

        <AnimatePresence>
          {open && (
            <MotionBox
              key="note"
              p={4}
              bg="whiteAlpha.900"
              borderRadius="2xl"
              initial={{ scale: 0.8, opacity: 0, rotate: -6 }}
              animate={{ scale: 1, opacity: 1, rotate: 0 }}
              exit={{ scale: 0.75, opacity: 0 }}
              transition={{ type: "spring", stiffness: 110, damping: 12 }}
              boxShadow="xl"
              w="full"
              // ensure the card itself cannot overflow the viewport
              maxH={maxHeight}
              overflow="hidden"
            >
              <Box display="flex" justifyContent="flex-end" mb={-2}>
                <IconButton aria-label="close" icon={<CloseIcon />} size="sm" onClick={handleClose} />
              </Box>

              {/* Video area - AspectRatio keeps 16:9 and responsive */}
              {finalVideoSrc ? (
                <Box
                  mt={2}
                  borderRadius="lg"
                  overflow="hidden"
                  boxShadow="md"
                  bg="black"
                  display="flex"
                  justifyContent="center"
                >
                  <AspectRatio
                    ratio={16 / 9}
                    w="100%"
                    // limit size so it never exceeds the viewport height
                    maxW={maxWidth}
                    maxH={maxHeight}
                    sx={{
                      // prevent AspectRatio from expanding past the card and causing scroll
                      display: "block",
                    }}
                  >
                    <video
                      ref={videoRef}
                      src={finalVideoSrc}
                      controls
                      playsInline
                      preload="metadata"
                      // autoplay only with muted to increase browser acceptance
                      {...(autoplay ? { autoPlay: true, muted: true } : {})}
                      style={{
                        width: "100%",
                        height: "100%",
                        display: "block",
                        objectFit: "contain",
                        background: "black",
                      }}
                    />
                  </AspectRatio>
                </Box>
              ) : (
                <Box>
                  <Text fontSize="lg" fontWeight="bold" color="pink.500">
                    🎉 Surprise! 🎉
                  </Text>
                  <Text mt={4} fontSize="md">
                    No video found. Upload the personal video from your device and it will play inside the card.
                  </Text>

                  <Input mt={4} type="file" accept="video/*" onChange={handleFile} />

                  <Text mt={3} fontSize="sm" color="gray.500" wordBreak="break-all">
                    Tip: Place your file in <code>/public/videos/surprise.mp4</code> and pass it as{" "}
                    <code>videoSrc="/videos/surprise.mp4"</code>.
                  </Text>
                </Box>
              )}

              {/* <Box mt={4} textAlign="center">
                <Text fontSize="md">Dear {PERSON_NAME}, enjoy your personal video 💫</Text>
                <Text mt={1} fontStyle="italic">— {FROM_NAME}</Text>
              </Box> */}
            </MotionBox>
          )}
        </AnimatePresence>
      </VStack>
    </Box>
  );
}


