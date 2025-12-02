import React from 'react'

export default function Features() {
  return (
  <section id="features" className="py-20 px-6 md:px-0 bg-[#fffaf7] dark:bg-[#0b1220] transition-colors duration-300">
      <div className="container mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white">Features</h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">Our AI Mock Interview platform offers a range of powerful features:</p>
        </div>

  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <article className="rounded-2xl p-6 bg-gradient-to-r from-[#ff6a00] to-[#ff0066] text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,106,0,0.18)] dark:shadow-[0_8px_30px_rgba(255,140,80,0.06)] dark:hover:shadow-[0_18px_60px_rgba(255,106,0,0.28)]">
            <h3 className="text-xl font-bold">AI Mock Interviews</h3>
            <p className="mt-2 text-base font-medium">Experience realistic interview scenarios with our advanced AI that adapts to your level and role.</p>
          </article>

          <article className="rounded-2xl p-6 bg-gradient-to-r from-[#ff6a00] to-[#ff0066] text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,106,0,0.18)] dark:shadow-[0_8px_30px_rgba(255,140,80,0.06)] dark:hover:shadow-[0_18px_60px_rgba(255,106,0,0.28)]">
            <h3 className="text-xl font-bold">Instant Feedback</h3>
            <p className="mt-2 text-base font-medium">Get immediate, actionable feedback on delivery, content, and confidence to improve quickly.</p>
          </article>

          <article className="rounded-2xl p-6 bg-gradient-to-r from-[#ff6a00] to-[#ff0066] text-white shadow-md transform transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,106,0,0.18)] dark:shadow-[0_8px_30px_rgba(255,140,80,0.06)] dark:hover:shadow-[0_18px_60px_rgba(255,106,0,0.28)]">
            <h3 className="text-xl font-bold">Comprehensive Reports</h3>
            <p className="mt-2 text-base font-medium">Receive detailed reports highlighting strengths, areas for improvement, and recommended next steps.</p>
          </article>
        </div>
      </div>
    </section>
  )
}
