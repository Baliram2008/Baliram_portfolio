import FadeIn from './FadeIn'

const SKILLS = [
  {
    num: '01',
    name: 'Frontend Development',
    desc: 'Building clean, responsive interfaces with HTML, CSS and JavaScript — with real attention to layout and detail.',
  },
  {
    num: '02',
    name: 'React.js',
    desc: 'Component-based UIs, state management and reusable structure for interfaces that scale without getting messy.',
  },
  {
    num: '03',
    name: 'MySQL',
    desc: 'Comfortable writing queries and structuring relational databases to back real applications.'
  },
  {
    num: '04',
    name: 'Python',
    desc: 'Building strong Python fundamentals through problem-solving and small programs, as the foundation for my move into AI and machine learning.'
  },
  {
    num: '05',
    name: 'AI / ML — in progress',
    desc: 'Learning Python and core machine learning concepts, building toward a future as an AI/ML engineer.',
  },
]

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="bg-white rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
          style={{ color: '#0C0C0C', fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Skills
        </h2>
      </FadeIn>

      <div className="max-w-5xl mx-auto">
        {SKILLS.map((skill, i) => (
          <FadeIn key={skill.num} delay={i * 0.1} y={20}>
            <div
              className="flex items-start gap-6 sm:gap-10 py-8 sm:py-10 md:py-12"
              style={{ borderBottom: i < SKILLS.length - 1 ? '1px solid rgba(12,12,12,0.15)' : 'none' }}
            >
              <span
                className="font-black flex-shrink-0"
                style={{ color: '#0C0C0C', fontSize: 'clamp(3rem, 10vw, 140px)', lineHeight: 1 }}
              >
                {skill.num}
              </span>
              <div>
                <h3
                  className="font-medium uppercase mb-2"
                  style={{ color: '#0C0C0C', fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {skill.name}
                </h3>
                <p
                  className="font-light leading-relaxed max-w-2xl"
                  style={{ color: '#0C0C0C', opacity: 0.6, fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {skill.desc}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  )
}
