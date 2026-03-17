import SmoothScrollProvider from "../components/SmoothScrollProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PortfolioCard from "../components/PortfolioCard";
import { projects } from "../../lib/data";

function Row({ title, items }) {
  return (
    <div className="mb-12">
      <h2 className="text-2xl md:text-3xl font-bebas text-white mb-4 px-6 md:px-12 lg:px-24 tracking-wide">
        {title}
      </h2>
      <div className="flex overflow-x-auto gap-4 px-6 md:px-12 lg:px-24 pb-8 horizontal-scrollbar snap-x snap-mandatory">
        {items.map((project, idx) => (
          <div key={`${project.id}-${idx}`} className="snap-start flex-shrink-0 w-[280px] md:w-[380px] h-[400px]">
            <PortfolioCard project={project} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PortfolioPage() {
  const featured = projects[0];
  
  return (
    <SmoothScrollProvider>
      <Navbar />

      <main className="min-h-screen bg-[#060606] pb-24">
        {/* Netflix Hero Section */}
        <section className="relative w-full h-[80vh] md:h-[90vh] flex items-end pb-24 px-6 md:px-12 lg:px-24">
          {/* Background Video or Image */}
          <div className="absolute inset-0 w-full h-full">
            <video
              src={featured.previewVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060606] to-transparent opacity-80" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-red-500 font-bold tracking-[0.2em] text-xs uppercase font-sans border border-red-500/30 px-2 py-1 bg-red-500/10 rounded">
                Trending Now
              </span>
            </div>
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide mb-4">
              {featured.title}
            </h1>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed mb-8 max-w-lg">
              {featured.description}
            </p>
            <div className="flex items-center gap-4">
              <a
                href={`/portfolio/${featured.id}`}
                className="bg-white text-black px-8 py-3 rounded text-sm font-bold tracking-widest flex items-center gap-2 hover:bg-neutral-200 transition-colors"
              >
                <span>▶</span> PLAY
              </a>
              <a
                href={`/portfolio/${featured.id}`}
                className="bg-zinc-800/80 text-white px-8 py-3 rounded text-sm font-bold tracking-widest flex items-center gap-2 hover:bg-zinc-700 transition-colors backdrop-blur-sm border border-white/10"
              >
                MORE INFO
              </a>
            </div>
          </div>
        </section>

        {/* Rows */}
        <div className="relative z-20 -mt-24 space-y-4">
          <Row title="Latest Releases" items={projects} />
          <Row title="Award Winning" items={[...projects].reverse()} />
          <Row title="Documentaries & Stories" items={[projects[2], projects[4], projects[5], projects[1], projects[0], projects[3]]} />
        </div>
      </main>

      <style dangerouslySetInnerHTML={{__html: `
        .horizontal-scrollbar::-webkit-scrollbar {
          height: 8px;
        }
        .horizontal-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.02);
          border-radius: 10px;
        }
        .horizontal-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
        }
        .horizontal-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.2);
        }
      `}} />

      <Footer />
    </SmoothScrollProvider>
  );
}
