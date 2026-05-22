export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      <section className="max-w-3xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-sm font-medium px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          Health Optimization
        </span>
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
          Find Patterns Between<br />
          <span className="text-[#58a6ff]">Habits &amp; Health Metrics</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-10 max-w-xl mx-auto">
          Correlate your daily habits — sleep, exercise, diet — with health outcomes like weight, mood, and energy. Discover what actually moves the needle for your body.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Tracking — $9/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required to explore.</p>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="font-semibold text-white mb-2">Correlation Analysis</h3>
            <p className="text-sm text-[#8b949e]">Statistical engine surfaces which habits most strongly predict your energy, mood, and weight changes.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📝</div>
            <h3 className="font-semibold text-white mb-2">Daily Habit Logging</h3>
            <p className="text-sm text-[#8b949e]">Quick-entry forms for sleep hours, exercise type, meals, stress, and custom metrics you define.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">💡</div>
            <h3 className="font-semibold text-white mb-2">Automated Insights</h3>
            <p className="text-sm text-[#8b949e]">Weekly summaries highlight your top positive correlations and flag habits dragging your metrics down.</p>
          </div>
        </div>
      </section>

      <section className="max-w-md mx-auto px-6 pb-24">
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold text-sm uppercase tracking-wider mb-2">Pro Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$9</div>
          <p className="text-[#8b949e] mb-6">per month</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited habit & metric tracking',
              'Correlation dashboard & charts',
              'Automated weekly insights',
              'Custom metric definitions',
              'Data export (CSV)'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-6 py-3 rounded-lg transition-colors"
          >
            Get Started
          </a>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-10">Frequently Asked Questions</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the correlation analysis work?</h3>
            <p className="text-sm text-[#8b949e]">We use Pearson and Spearman correlation coefficients to measure the statistical relationship between each habit you log and each health metric over time. The more data you enter, the more accurate the insights become.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What habits and metrics can I track?</h3>
            <p className="text-sm text-[#8b949e]">Built-in options include sleep duration, exercise type and duration, water intake, diet quality, stress level, weight, mood, and energy. You can also define fully custom habits and metrics.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel my subscription anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel with one click from your account settings. You keep access until the end of your billing period and can export all your data at any time.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] py-8 text-center text-sm text-[#8b949e]">
        <p>© {new Date().getFullYear()} Health Habit Correlation Tracker. All rights reserved.</p>
      </footer>
    </main>
  )
}
