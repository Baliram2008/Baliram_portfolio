export default function Background() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-bg" aria-hidden="true">
      <div className="absolute inset-0 grid-bg" />
      <div
        className="blob-a absolute -top-40 -left-32 h-[30rem] w-[30rem] rounded-full opacity-20 blur-3xl"
        style={{ background: 'radial-gradient(circle, #f5b544 0%, transparent 70%)' }}
      />
      <div
        className="blob-b absolute top-1/3 -right-40 h-[28rem] w-[28rem] rounded-full opacity-[0.14] blur-3xl"
        style={{ background: 'radial-gradient(circle, #e58a2b 0%, transparent 70%)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg" />
    </div>
  )
}
