import Hero from "./components/blocks/scroll-expansion-hero"
import { Gallery4 } from "./components/blocks/gallery4"
import { GooeyText } from "./components/ui/gooey-text-morphing"
import { SplineScene } from "./components/blocks/splite"
import { Spotlight } from "./components/ui/spotlight"

const mediaContent = {
  src: "https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=1280&q=80",
  background: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&q=80",
  title: "Immersive Experience",
  date: "Cosmic Journey",
  scrollToExpand: "Scroll to expand",
}

export default function App() {
  return (
    <main className="relative min-h-screen bg-[var(--color-bg)]">
      <section className="relative w-full h-[500px] bg-black/[0.96] overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />
        <div className="flex h-full max-w-7xl mx-auto px-6">
          <div className="flex-1 p-8 relative z-10 flex flex-col justify-center">
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
              Interactive 3D
            </h1>
            <p className="mt-4 text-neutral-300 max-w-lg">
              Bring your UI to life with beautiful 3D scenes. Create immersive experiences that capture attention.
            </p>
          </div>
          <div className="flex-1 relative">
            <SplineScene scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode" className="w-full h-full" />
          </div>
        </div>
      </section>

      <Hero
        mediaType="image"
        mediaSrc={mediaContent.src}
        bgImageSrc={mediaContent.background}
        title={mediaContent.title}
        date={mediaContent.date}
        scrollToExpand={mediaContent.scrollToExpand}
        textBlend
      >
        <div className="max-w-4xl mx-auto text-center py-16">
          <GooeyText
            texts={["Design", "Engineering", "Innovation", "Excellence"]}
            morphTime={1}
            cooldownTime={0.25}
            className="font-bold mb-8"
            textClassName="text-white"
          />
        </div>
      </Hero>

      <Gallery4 />

      <footer className="text-center py-8 px-6 border-t border-white/[0.04]">
        <p className="text-[11px] tracking-[0.05em] text-[var(--color-muted)]">
          © 2026 <a href="#" className="text-[var(--color-accent)] no-underline">NOVA Studio</a> — Crafted with intention
        </p>
      </footer>
    </main>
  )
}
