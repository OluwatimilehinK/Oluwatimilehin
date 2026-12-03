import { useCallback, useEffect, useState } from "react"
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
    // overflow-x-clip (not hidden) so the sticky Work bar still works
    <div className="relative min-h-screen overflow-x-clip">
      <DotField />
      <Sidebar />
      <div className="fixed right-6 top-6 z-40">
        <ThemeToggle />
      </div>

      <main key={path} className="mx-auto w-full px-6 pb-40 pt-6 md:w-[610px] md:px-0">
        <MobileHeader />
        {page.content}
        <Footer />
      </main>

      <AskCard onOpen={() => setChatOpen(true)} hidden={chatOpen} />
      <ChatWidget open={chatOpen} onClose={closeChat} />
      <Dock chatOpen={chatOpen} onOpenChat={() => setChatOpen((o) => !o)} />
    </div>
  )
}

export default App
