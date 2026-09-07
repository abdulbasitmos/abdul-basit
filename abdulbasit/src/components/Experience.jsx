import { Briefcase, Calendar, Code } from 'lucide-react';
import companyLogo from './WhatsApp Image 2026-06-20 at 10.34.24 AM.jpeg';

const EXPERIENCE_DATA = [
  {
    role: 'Lead Frontend Developer',
    company: 'Trinity Pixel Hub',
    logo: companyLogo,
    period: '2023 - Present',
    responsibilities: [
      'Architected micro-frontend web platforms handling over 1.2M daily active page hits.',
      'Reduced initial bundle sizes by 42% utilizing code-splitting and asset lazy-loading practices.',
      'Mentored a team of 6 engineers on React design paradigms, testing methodologies, and accessibility standards.'
    ],
    skills: ['React', 'TypeScript', 'Next.js', 'Redux Toolkit', 'Jest']
  },
  {
    role: 'Senior Software Engineer',
    company: 'Skyline Cloud Services',
    period: '2021 - 2023',
    responsibilities: [
      'Led the migration of legacy jQuery websites to standard modular React implementations.',
      'Configured complex server-side render pipelines using Next.js, significantly boosting organic SEO metrics.',
      'Structured real-time communication modules using socket interfaces for dashboard data telemetry.'
    ],
    skills: ['React', 'Next.js', 'Tailwind CSS', 'GraphQL', 'Docker']
  },
  {
    role: 'Web Application Developer',
    company: 'Synergy Digital Marketing',
    period: '2019 - 2021',
    responsibilities: [
      'Designed over 25 custom responsive marketing sites, e-commerce templates, and landing pages.',
      'Integrated payment gateway endpoints, authentication flows, and dynamic CMS dashboards.',
      'Ensured 98%+ Lighthouse audits for performance and accessible screen reader tools.'
    ],
    skills: ['JavaScript', 'HTML5', 'Sass', 'REST APIs', 'Node.js']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 bg-transparent relative overflow-hidden">
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="px-4 py-1 rounded-full border border-emerald-600/30 bg-emerald-100 text-emerald-800 font-mono text-xs font-semibold tracking-widest uppercase mb-4 shadow-sm">
            // PROFESSIONAL PATH
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight font-outfit">
            Work <span className="text-emerald-700">History</span>
          </h2>
          <div className="w-12 h-[3px] bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full mt-4" />
        </div>

        {/* Timeline Layout */}
        <div className="relative border-l-2 border-emerald-500/30 pl-6 sm:pl-8 ml-4 sm:ml-6 flex flex-col gap-12">
          {EXPERIENCE_DATA.map((job, idx) => (
            <div key={idx} className="relative group text-left p-6 sm:p-8 rounded-2xl bg-white border border-emerald-500/20 shadow-md hover:shadow-xl transition-all duration-300">
              
              {/* Orb indicator with icons */}
              <div className="absolute -left-[45px] sm:-left-[53px] top-6 w-10 h-10 rounded-full bg-white border-2 border-emerald-500 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-md">
                <Briefcase className="w-4 h-4" />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-4">
                  {job.logo && (
                    <img src={job.logo} alt={`${job.company} logo`} className="w-11 h-11 rounded-xl object-cover border border-emerald-500/30 shadow-sm" />
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 group-hover:text-emerald-700 transition-colors font-outfit">
                      {job.role}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-slate-600">
                      {job.company}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full w-fit shadow-xs">
                  <Calendar className="w-3.5 h-3.5" />
                  {job.period}
                </div>
              </div>

              {/* Responsibilities list */}
              <ul className="list-disc list-outside pl-4 text-slate-700 space-y-2 mb-6 text-sm leading-relaxed font-sans">
                {job.responsibilities.map((resp, respIdx) => (
                  <li key={respIdx}>{resp}</li>
                ))}
              </ul>

              {/* Skills applied */}
              <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
                {job.skills.map((skill, skillIdx) => (
                  <span
                    key={skillIdx}
                    className="flex items-center gap-1 px-3 py-1 text-xs font-mono rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-900 font-medium"
                  >
                    <Code className="w-3 h-3 text-emerald-600" />
                    {skill}
                  </span>
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
