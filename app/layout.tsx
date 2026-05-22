import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Health Habit Correlation Tracker',
  description: 'Find patterns between habits and health metrics. Correlate sleep, exercise, and diet with weight, mood, and energy to optimize your health.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="414ed879-d918-43aa-8c57-7e178b509270"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen">{children}</body>
    </html>
  )
}
