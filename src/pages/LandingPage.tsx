import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Bot,
  Users,
  Search,
  ArrowRight,
  CheckCircle2,
  FileBadge,
  Sparkles,
  Lock,
  Zap,
} from 'lucide-react';
import { Logo } from '@/components/ui/Logo';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-900">
      {/* Nav */}
      <nav className="sticky top-0 z-40 border-b border-slate-200/60 bg-white/80 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/80">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <div className="flex items-center gap-3">
            <Link to="/login" className="btn-ghost">
              Login
            </Link>
            <Link to="/register" className="btn-primary">
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-50 via-white to-accent-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800" />
        <div className="absolute right-0 top-0 -z-10 h-96 w-96 rounded-full bg-primary-200/30 blur-3xl dark:bg-primary-900/20" />
        <div className="absolute left-0 bottom-0 -z-10 h-96 w-96 rounded-full bg-accent-200/30 blur-3xl dark:bg-accent-900/20" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:px-8 lg:py-24">
          <div className="animate-slide-up">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-medium text-primary-700 ring-1 ring-primary-200 dark:bg-primary-900/20 dark:text-primary-300 dark:ring-primary-800">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Certificate Management
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              InfoVault<span className="text-primary-600 dark:text-primary-400">-AI</span>
            </h1>
            <p className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-300 sm:text-2xl">
              Your intelligent certificate & information vault
            </p>
            <p className="mt-4 max-w-xl text-base text-slate-600 dark:text-slate-400">
              Securely manage certificates, employee records, and retrieve important information
              instantly with AI-powered assistance.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/register" className="btn-primary text-base">
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link to="/login" className="btn-secondary text-base">
                Login
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                No setup required
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                AI-powered search
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                Secure storage
              </span>
            </div>
          </div>

          {/* Dashboard preview card */}
          <div className="relative animate-slide-up lg:pl-8" style={{ animationDelay: '0.1s' }}>
            <div className="card overflow-hidden p-0 shadow-2xl">
              {/* Preview header */}
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-700 dark:bg-slate-700/50">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="text-xs font-medium text-slate-400">InfoVault-AI Dashboard</span>
              </div>
              {/* Preview body */}
              <div className="p-5">
                <div className="grid grid-cols-3 gap-3">
                  <div className="rounded-xl bg-primary-50 p-3 dark:bg-primary-900/20">
                    <FileBadge className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">8</p>
                    <p className="text-xs text-slate-500">Certificates</p>
                  </div>
                  <div className="rounded-xl bg-accent-50 p-3 dark:bg-accent-900/20">
                    <Users className="h-5 w-5 text-accent-600 dark:text-accent-400" />
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">12</p>
                    <p className="text-xs text-slate-500">Employees</p>
                  </div>
                  <div className="rounded-xl bg-green-50 p-3 dark:bg-green-900/20">
                    <Bot className="h-5 w-5 text-green-600 dark:text-green-400" />
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">24</p>
                    <p className="text-xs text-slate-500">Queries</p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  {['AWS Certified Developer', 'Java Programming', 'Spring Boot Certification'].map((cert) => (
                    <div
                      key={cert}
                      className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-700"
                    >
                      <span className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                        <FileBadge className="h-4 w-4 text-primary-500" />
                        {cert}
                      </span>
                      <span className="rounded-full bg-green-50 px-2 py-0.5 text-xs font-medium text-green-600 dark:bg-green-900/20 dark:text-green-400">
                        Active
                      </span>
                    </div>
                  ))}
                </div>
                {/* AI chat preview */}
                <div className="mt-4 rounded-xl bg-slate-50 p-3 dark:bg-slate-700/30">
                  <div className="flex items-start gap-2">
                    <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary-500 to-primary-700">
                      <Bot className="h-4 w-4 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                        When does my AWS certificate expire?
                      </p>
                      <p className="mt-1 rounded-lg bg-white px-3 py-2 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        Your AWS Certified Developer certificate expires on 15 January 2029.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Everything you need in one platform
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
            Powerful features designed to keep your certificates and employee information organized and accessible.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: 'Secure Storage',
              description: 'Keep important certificates and documents organized in one secure place.',
              color: 'from-blue-500 to-blue-600',
            },
            {
              icon: Bot,
              title: 'AI Assistant',
              description: 'Ask questions about your certificates and retrieve relevant information instantly.',
              color: 'from-primary-500 to-primary-600',
            },
            {
              icon: Users,
              title: 'Employee Management',
              description: 'Add, update, search and manage employee records from one dashboard.',
              color: 'from-accent-500 to-accent-600',
            },
            {
              icon: Search,
              title: 'Smart Information Retrieval',
              description: 'Find important information without manually searching through documents.',
              color: 'from-green-500 to-green-600',
            },
          ].map((feature) => (
            <div
              key={feature.title}
              className="group card p-6 transition-all hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.color} shadow-lg transition-transform group-hover:scale-110`}
              >
                <feature.icon className="h-6 w-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{feature.title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-slate-50 py-16 dark:bg-slate-800/50 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              How it works
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600 dark:text-slate-400">
              Get started in minutes with our simple 4-step process.
            </p>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: 1, title: 'Create your account', icon: Lock, desc: 'Sign up and set up your secure vault in seconds.' },
              { step: 2, title: 'Upload/store certificates', icon: FileBadge, desc: 'Add your certificates with all relevant details.' },
              { step: 3, title: 'Ask the AI Assistant', icon: Bot, desc: 'Query your certificates using natural language.' },
              { step: 4, title: 'Get the required information', icon: Zap, desc: 'Receive instant answers from your stored data.' },
            ].map((item) => (
              <div key={item.step} className="relative text-center">
                <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-md ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                  <item.icon className="h-7 w-7 text-primary-600 dark:text-primary-400" />
                </div>
                <div className="mb-2 text-sm font-bold text-primary-600 dark:text-primary-400">
                  Step {item.step}
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-white">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.desc}</p>
                {item.step < 4 && (
                  <div className="absolute top-8 -right-4 hidden h-0.5 w-8 bg-gradient-to-r from-primary-300 to-transparent lg:block" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-600 to-primary-800 px-8 py-12 text-center shadow-xl sm:px-16 sm:py-16">
          <div className="absolute right-0 top-0 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-accent-400/20 blur-2xl" />
          <h2 className="relative text-3xl font-bold text-white sm:text-4xl">
            Ready to secure your certificates?
          </h2>
          <p className="relative mx-auto mt-3 max-w-2xl text-base text-primary-100">
            Join InfoVault-AI today and experience AI-powered certificate management.
          </p>
          <Link
            to="/register"
            className="relative mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-primary-700 shadow-lg transition-transform hover:scale-105"
          >
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-700">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <Logo size="sm" />
            <p className="text-sm text-slate-500 dark:text-slate-400">© 2026 InfoVault-AI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
