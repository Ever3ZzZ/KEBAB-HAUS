import Contact from "@/components/Contact"
import Footer from "@/components/Footer"
import Gallery from "@/components/Gallery"
import Hero from "@/components/Hero"
import Marquee from "@/components/Marquee"
import MenuSection from "@/components/MenuSection"
import Nav from "@/components/Nav"
import Signature from "@/components/Signature"
import Story from "@/components/Story"

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Signature />
        <MenuSection />
        <Gallery />
        <Story />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
