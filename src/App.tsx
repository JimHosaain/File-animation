import { useEffect, useState } from 'react'
import { Moon, Sun } from 'lucide-react'
import { motion } from 'framer-motion'
import FolderInteraction from '@/components/ui/folder-interaction'

function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f6f7fb] text-foreground transition-colors duration-300 dark:bg-[#05070d]">

      <button
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        className="absolute right-6 top-5 z-40 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground shadow-sm transition hover:scale-[1.02] sm:right-7 sm:top-6"
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>

      <section className="relative z-10 flex min-h-screen flex-col items-center justify-center px-3 py-10 sm:px-4">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="w-full max-w-3xl"
        >
          <FolderInteraction />
        </motion.div>
      </section>
    </main>
  )
}

export default App
