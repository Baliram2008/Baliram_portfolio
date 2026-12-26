import { Moon, Boxes, Sparkles, Layers3 } from 'lucide-react'
import FadeIn from './FadeIn'
import AnimatedText from './AnimatedText'
import ContactButton from './ContactButton'

export default function AboutSection() {
  return (
    <section
      id="about"
      className="min-h-screen relative flex flex-col items-center justify-center px-5 sm:px-8 md:px-10 py-20"
    >
      {/* decorative corner shapes (placeholders — swap for real icons/renders if you like) */}
      <FadeIn delay={0.1} x={-80} y={0} duration={0.9} className="hidden sm:block absolute top-[4%] left-[1%] sm:left-[2%] md:left-[4%]">
        <div className="w-[100px] md:w-[150px] aspect-square rounded-full border border-line flex items-center justify-center bg-white/[0.02]">
          <Moon className="w-10 h-10 md:w-14 md:h-14 text-ink" strokeWidth={1.2} />
        </div>
      </FadeIn>
      <FadeIn delay={0.25} x={-80} y={0} duration={0.9} className="hidden sm:block absolute bottom-[8%] left-[3%] sm:left-[6%] md:left-[10%]">
        <div className="w-[80px] md:w-[120px] aspect-square rounded-2xl border border-line flex items-center justify-center bg-white/[0.02]">
          <Boxes className="w-8 h-8 md:w-10 md:h-10 text-ink" strokeWidth={1.2} />
        </div>
      </FadeIn>
      <FadeIn delay={0.15} x={80} y={0} duration={0.9} className="hidden sm:block absolute top-[4%] right-[1%] sm:right-[2%] md:right-[4%]">
        <div className="w-[100px] md:w-[150px] aspect-square rounded-full border border-line flex items-center justify-center bg-white/[0.02]">
          <Sparkles className="w-10 h-10 md:w-14 md:h-14 text-ink" strokeWidth={1.2} />
        </div>
      </FadeIn>
      <FadeIn delay={0.3} x={80} y={0} duration={0.9} className="hidden sm:block absolute bottom-[8%] right-[3%] sm:right-[6%] md:right-[10%]">
        <div className="w-[90px] md:w-[130px] aspect-square rounded-2xl border border-line flex items-center justify-center bg-white/[0.02]">
          <Layers3 className="w-9 h-9 md:w-11 md:h-11 text-ink" strokeWidth={1.2} />
        </div>
      </FadeIn>

      <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase leading-none tracking-tight text-center"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </h2>
        </FadeIn>

        <AnimatedText
          text="I am a second-year BCA student with a focused interest in AI and machine learning. I am building a strong foundation in data and problem-solving through consistent practice and structured learning. My goal is to become an engineer who creates reliable, intelligent systems that solve real problems, and I am eager to learn, collaborate and grow."
          className="text-ink font-medium text-center leading-relaxed max-w-[560px]"
        />
      </div>

      <div className="mt-16 sm:mt-20 md:mt-24">
        <FadeIn delay={0}>
          <ContactButton />
        </FadeIn>
      </div>
    </section>
  )
}
