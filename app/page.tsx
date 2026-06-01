export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'

  return (
    <main className="max-w-3xl mx-auto px-4 py-16">
      {/* Hero */}
      <section className="text-center mb-20">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          HR Cost Intelligence
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Calculate the True Cost of<br />
          <span className="text-[#58a6ff]">Employee Benefits</span>
        </h1>
        <p className="text-[#8b949e] text-lg max-w-xl mx-auto mb-8">
          Stop guessing. Input salary and benefits to instantly see total compensation cost — taxes, insurance, payroll burden, and every hidden fee included.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Calculating — $9/mo
        </a>
        <p className="text-[#8b949e] text-sm mt-3">Built for HR managers at 50–500 employee companies</p>
      </section>

      {/* Feature highlights */}
      <section className="grid sm:grid-cols-3 gap-4 mb-20">
        {[
          { title: 'Payroll Tax Breakdown', desc: 'FICA, FUTA, SUTA — calculated per employee automatically.' },
          { title: 'Benefits Cost Modeling', desc: 'Health, dental, vision, 401k match, PTO accrual and more.' },
          { title: 'Total Burden Rate', desc: 'See the real cost multiplier on every salary you offer.' },
        ].map((f) => (
          <div key={f.title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <h3 className="text-white font-semibold mb-2">{f.title}</h3>
            <p className="text-[#8b949e] text-sm">{f.desc}</p>
          </div>
        ))}
      </section>

      {/* Pricing */}
      <section className="mb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 max-w-sm mx-auto text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-3">Pro Plan</p>
          <p className="text-5xl font-bold text-white mb-1">$9</p>
          <p className="text-[#8b949e] text-sm mb-6">per month, cancel anytime</p>
          <ul className="text-left text-sm text-[#c9d1d9] space-y-2 mb-8">
            {[
              'Unlimited benefit calculations',
              'Full tax & burden rate breakdown',
              'Calculation history & exports',
              'Multi-employee batch mode',
              'Priority email support',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span> {item}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'What does the calculator include?',
              a: 'It covers employer payroll taxes (FICA, FUTA, SUTA), health/dental/vision insurance premiums, 401k matching, PTO accrual costs, workers comp estimates, and other common benefits — giving you a full burden rate per employee.',
            },
            {
              q: 'Who is this built for?',
              a: 'HR managers and finance leads at companies with 50–500 employees who need accurate total compensation data for budgeting, hiring decisions, and board reporting.',
            },
            {
              q: 'Can I cancel anytime?',
              a: 'Yes. Your subscription is managed through Lemon Squeezy. Cancel anytime from your billing portal with no penalties or hidden fees.',
            },
          ].map((item) => (
            <div key={item.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <p className="text-white font-semibold mb-2">{item.q}</p>
              <p className="text-[#8b949e] text-sm">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="text-center text-[#8b949e] text-xs">
        &copy; {new Date().getFullYear()} Employee Benefits Cost Calculator. All rights reserved.
      </footer>
    </main>
  )
}
