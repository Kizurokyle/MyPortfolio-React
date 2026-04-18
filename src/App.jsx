import AboutMe from "./Components/AboutMe"
import Contact from "./Components/Contact"
import Education from "./Components/Education"
import Experience from "./Components/Experience"
import Skills from "./Components/Skills"

function App() {

  return (
    <>
    <div className="bg-gray-50 text-gray-900 font-sans">
      <header className="text-center py-8 bg-blue-500 text-white">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
      </header>
      <main className="max-w-6xl mx-auto p-6">
        <AboutMe />
        <Education />
        <Experience />
        <Skills />
        <Contact />
      </main>
    </div>
    </>
  )
}

export default App
