import React, { useEffect } from 'react';
import FadeIn from '../Animations/FadeIn';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Server, Zap, Smartphone, Globe } from 'lucide-react';

const CaseStudyPage: React.FC = () => {
  useEffect(() => {
    document.title = "ByteSage Performance Audit | Gulf Construction Transformation";
  }, []);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent"></div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <FadeIn direction="up">
            <span className="inline-block py-1 px-3 rounded-full bg-gc-red/20 text-gc-red border border-gc-red/30 text-xs font-bold uppercase tracking-widest mb-6">
              The "Immediate Reality" Hit
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight">
              From 10-Minute Timeouts <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gc-red to-orange-500">to 400ms Delivery.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed">
              A technical audit and infrastructure recovery roadmap for Gulf Construction Online by ByteSage Agency.
            </p>
            <button className="px-8 py-4 bg-gc-red text-white font-bold text-sm uppercase tracking-widest hover:bg-red-700 transition-colors rounded-sm shadow-lg shadow-red-900/20">
              [Schedule a Technical Briefing]
            </button>
          </FadeIn>
        </div>
      </section>

      {/* Phase 1: The Diagnosis */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FadeIn direction="right">
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-6 border-l-4 border-gc-red pl-6">
                Phase 1: The Diagnosis <span className="text-slate-400 font-sans text-xl block mt-1 font-normal">(The Pain)</span>
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                "During our February 2026 infrastructure audit, we identified that the Gulf Construction portal, a pillar of regional industry news is currently experiencing catastrophic latency. With over 1,000 pages of legacy HTML/JS assets, the current server architecture is failing to handle high-concurrency traffic."
              </p>
              
              <div className="space-y-6">
                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                  <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                    <Server size={20} /> Time to First Byte (TTFB)
                  </h3>
                  <p className="text-red-700/80 text-sm">10+ minute hangs during peak editorial cycles.</p>
                </div>
                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                  <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                    <Smartphone size={20} /> Ad Viewability Leak
                  </h3>
                  <p className="text-red-700/80 text-sm">An estimated 60% of mobile users bounce before a single ad impression is recorded.</p>
                </div>
                <div className="bg-red-50 p-6 rounded-lg border border-red-100">
                  <h3 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                    <Globe size={20} /> SEO Decay
                  </h3>
                  <p className="text-red-700/80 text-sm">Failing Core Web Vitals (CWV) thresholds are actively deprioritizing your Vision 2030 coverage in Google Search.</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn direction="left" delay={0.2}>
              <div className="bg-slate-100 rounded-xl p-8 border border-slate-200 shadow-inner">
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono text-xs text-slate-500">AUDIT_LOG_2026_02.TXT</span>
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                </div>
                <div className="font-mono text-sm space-y-2 text-slate-700">
                  <p><span className="text-red-500">[CRITICAL]</span> Server response time &gt; 5000ms</p>
                  <p><span className="text-red-500">[CRITICAL]</span> LCP (Largest Contentful Paint) &gt; 4.7s</p>
                  <p><span className="text-yellow-600">[WARN]</span> Unused JavaScript payload: 2.4MB</p>
                  <p><span className="text-red-500">[CRITICAL]</span> Mobile usability score: 20/100</p>
                  <p className="text-slate-400 mt-4 border-t border-slate-300 pt-4">Analysis complete. System health: CRITICAL.</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Phase 2: The Solution */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <FadeIn direction="up">
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-4">
                Phase 2: The ByteSage Infrastructure <span className="text-gc-red block mt-1">(The Cure)</span>
              </h2>
              <p className="text-slate-600 text-lg">
                "We didn't just build a 'new site.' We engineered a high-availability engine designed for 1,000+ page media libraries."
              </p>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FadeIn delay={0.1} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-3">Next.js 15 Partial Prerendering</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                The site "shell" and navigation load in 0.2s. Content streams in secondary threads, meaning the user never sees a blank screen.
              </p>
            </FadeIn>

            <FadeIn delay={0.2} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-50 text-purple-600 rounded-lg flex items-center justify-center mb-6">
                <CheckCircle size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-3">Intelligent Asset Pipeline</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                Automated conversion of your legacy archives into WebP/AVIF (reducing image weight by ~70%) without losing a single pixel of detail.
              </p>
            </FadeIn>

            <FadeIn delay={0.3} className="bg-slate-900 text-white p-8 rounded-xl shadow-lg shadow-slate-900/20 border border-slate-700 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
                <Globe size={120} />
              </div>
              <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center mb-6 backdrop-blur-sm border border-blue-500/30">
                <Globe size={24} />
              </div>
              <h3 className="font-bold text-white mb-3 text-lg">Edge-First Strategy</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                We deployed the site to the Edge, replicating content across 18+ global regions. Your audience gets instant load times, regardless of geography.
              </p>
              <div className="space-y-2 border-t border-slate-700 pt-4">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">Riyadh Node</span>
                  <span className="text-green-400">18ms</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">London Node</span>
                  <span className="text-green-400">22ms</span>
                </div>
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-slate-400">New York Node</span>
                  <span className="text-green-400">28ms</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-slate-700 space-y-3">
                 <div className="flex items-start gap-2">
                    <div className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="text-xs text-slate-300"><strong className="text-white">Smart Routing:</strong> Traffic is automatically routed to the nearest healthy data center, ensuring 100% uptime.</p>
                 </div>
                 <div className="flex items-start gap-2">
                    <div className="w-1 h-1 bg-blue-400 rounded-full mt-1.5 flex-shrink-0"></div>
                    <p className="text-xs text-slate-300"><strong className="text-white">Asset Optimization:</strong> Images are resized and compressed on the fly at the edge, reducing bandwidth costs by 40%.</p>
                 </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.4} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow md:col-span-3 lg:col-span-1">
              <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-6">
                <Server size={24} />
              </div>
              <h3 className="font-bold text-slate-900 mb-3">Dynamic Routing Engine</h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                <span className="font-mono text-xs bg-slate-100 px-1 py-0.5 rounded text-slate-500">/news/[slug]</span><br/>
                We don't rewrite 1,000 pages manually. We built <strong>one perfect template</strong> that renders all 1,000+ pages automatically. This means instant scalability with zero maintenance overhead.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Phase 3: The Results */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <FadeIn direction="up" className="mb-12 text-center">
            <h2 className="text-3xl font-serif font-bold text-slate-900 mb-2">Phase 3: The Results</h2>
            <p className="text-slate-500">Comparison of Key Metrics</p>
          </FadeIn>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <FadeIn direction="right" className="relative group overflow-hidden rounded-xl shadow-lg">
                <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">BEFORE</div>
                <img src="https://i.imgur.com/8Yq2pbR.png" alt="Legacy Portal" className="w-full h-64 object-cover grayscale opacity-70" />
                <div className="absolute inset-0 bg-slate-900/50 flex items-center justify-center">
                  <span className="text-white font-mono text-xl">Legacy Portal</span>
                </div>
              </FadeIn>
              <FadeIn direction="left" className="relative group overflow-hidden rounded-xl shadow-lg">
                <div className="absolute top-4 left-4 bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full z-10">AFTER</div>
                <img src="https://i.imgur.com/MpWP3ML.png" alt="ByteSage Prototype" className="w-full h-64 object-cover" />
                <div className="absolute inset-0 bg-gc-red/10 flex items-center justify-center">
                  <span className="text-white font-mono text-xl font-bold drop-shadow-md">ByteSage Prototype</span>
                </div>
              </FadeIn>
            </div>

            <FadeIn direction="up" delay={0.2}>
              <div className="overflow-hidden rounded-xl border border-slate-200 shadow-sm">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Audit Metric</th>
                      <th className="p-4 font-bold text-slate-500 text-sm uppercase tracking-wider">Legacy Portal</th>
                      <th className="p-4 font-bold text-gc-red text-sm uppercase tracking-wider">ByteSage Prototype</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-medium text-slate-900">Performance Score</td>
                      <td className="p-4 text-red-600 font-mono">20/100 (Critical)</td>
                      <td className="p-4 text-green-600 font-bold font-mono">82/100 (Optimal)</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-medium text-slate-900">Mobile Accessibility</td>
                      <td className="p-4 text-red-600 font-mono">Failed</td>
                      <td className="p-4 text-green-600 font-bold font-mono">Passed</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-medium text-slate-900">Infrastructure</td>
                      <td className="p-4 text-slate-600">Manual HTML/JS</td>
                      <td className="p-4 text-slate-900 font-bold">Next.js 15 / Edge-Ready</td>
                    </tr>
                    <tr className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 font-medium text-slate-900">User Experience</td>
                      <td className="p-4 text-red-600">Frustrating/Timeout</td>
                      <td className="p-4 text-green-600 font-bold">Instant/Fluid</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-slate-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-serif font-bold mb-6">Ready to transform your infrastructure?</h2>
          <button className="px-10 py-4 bg-white text-gc-red font-bold text-sm uppercase tracking-widest hover:bg-gray-100 transition-colors rounded-sm">
            [Schedule a Technical Briefing]
          </button>
        </div>
      </section>
    </div>
  );
};

export default CaseStudyPage;
