import { useCallback, useEffect, useState } from "react"
import { AnimatePresence, MotionConfig, motion } from "motion/react"
import { useRouter } from "./router"
import { Sidebar, MobileHeader } from "./layout/Sidebar"
import Dock from "./layout/Dock"
import Footer from "./layout/Footer"
import Intro from "./sections/Intro"
import Work from "./sections/Work"
import Strengths from "./sections/Strengths"
import About from "./sections/About"
import ChatWidget from "./components/ChatWidget"
import AskCard from "./components/AskCard"
import ThemeToggle from "./components/ThemeToggle"
import DotField from "./components/DotField"

const pages = {
  "/": {
    title: "Oluwatimilehin Kazeem — Frontend Engineer portfolio '26",
    content: (
      <>
        <Intro />
        <Work />
        <Strengths />
      </>
    ),
  },
  "/about": {
    title: "About — Oluwatimilehin Kazeem",
    content: <About />,
  },
}

const App = () => {
  const { path } = useRouter()
  const page = pages[path.replace(/\/+$/, "") || "/"] ?? pages["/"]
  const [chatOpen, setChatOpen] = useState(false)
  const closeChat = useCallback(() => setChatOpen(false), [])

  useEffect(() => {
    document.title = page.title
  }, [page])

  return (
    // reducedMotion="user": visitors who turned on "reduce motion" get no movement
    <MotionConfig reducedMotion="user">
      {/* overflow-x-clip (not hidden) so the sticky Work bar still works */}
      <div className="relative min-h-screen overflow-x-clip">
        <DotField />
        <Sidebar />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed right-6 top-6 z-40"
        >
          <ThemeToggle />
        </motion.div>

        {/* Fade between Home and About */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.main
            key={path}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            transition={{ duration: 0.3 }}
            className="mx-auto w-full px-6 pb-40 pt-6 md:w-[610px] md:px-0"
          >
            <MobileHeader />
            {page.content}
            <Footer />
          </motion.main>
        </AnimatePresence>

        <AskCard onOpen={() => setChatOpen(true)} hidden={chatOpen} />
        <ChatWidget open={chatOpen} onClose={closeChat} />
        <Dock chatOpen={chatOpen} onOpenChat={() => setChatOpen((o) => !o)} />
      </div>
    </MotionConfig>
  )
}

export default App
