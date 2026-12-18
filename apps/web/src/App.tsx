
import { useEffect, useState, type FormEvent } from 'react'
import {
  Activity,
  ArrowUpRight,
  Bell,
  Bot,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Cloud,
  Code2,
  FolderKanban,
  LayoutDashboard,
  Plus,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
  X,
} from 'lucide-react'

interface Project {
  name: string
  description: string
  status: string
  progress: number
  color: string
}

const initialProjects: Project[] = [
  {
    name: 'AI-PECO',
    description: 'Energy consumption optimizer',
    status: 'In progress',
    progress: 76,
    color: 'bg-cyan-400',
  },
  {
    name: 'ShopMate AI',
    description: 'AI-powered retail management',
    status: 'Planning',
    progress: 32,
    color: 'bg-violet-400',
  },
  {
    name: 'OpsMind AI',
    description: 'Intelligent DevOps platform',
    status: 'Active',
    progress: 58,
    color: 'bg-emerald-400',
  },
]

const activities = [
  {
    title: 'Requirements analysis completed',
    detail: 'AI Product Agent · AI-PECO',
    time: '12 minutes ago',
    icon: CheckCircle2,
    color: 'text-emerald-400',
  },
  {
    title: 'Frontend architecture generated',
    detail: 'Architect Agent · ShopMate AI',
    time: '38 minutes ago',
    icon: Workflow,
    color: 'text-cyan-400',
  },
  {
    title: 'Build validation passed',
    detail: 'QA Agent · OpsMind AI',
    time: '1 hour ago',
    icon: ShieldCheck,
    color: 'text-violet-400',
  },
]

function App() {
  const [projects, setProjects] = useState<Project[]>(() => {
    try {
      const savedProjects = localStorage.getItem('icpm-ai-projects')

      if (savedProjects) {
        const parsed = JSON.parse(savedProjects)

        if (Array.isArray(parsed)) {
          return parsed
        }
      }

      return initialProjects
    } catch {
      return initialProjects
    }
  })

  const [activeNav, setActiveNav] = useState('Overview')
  const [search, setSearch] = useState('')
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [projectDescription, setProjectDescription] = useState('')
  const [formError, setFormError] = useState('')

  // Persist projects whenever the project list changes.
  useEffect(() => {
    try {
      localStorage.setItem('icpm-ai-projects', JSON.stringify(projects))
    } catch (error) {
      console.error('Unable to save projects:', error)
    }
  }, [projects])

  const navigation = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Projects', icon: FolderKanban },
    { label: 'AI Workflows', icon: Workflow },
    { label: 'Code Generation', icon: Code2 },
    { label: 'Environments', icon: Cloud },
  ]

  const filteredProjects = projects.filter((project) => {
    const query = search.toLowerCase()

    return (
      project.name.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query)
    )
  })

  const handleCreateProject = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedName = projectName.trim()

    if (!trimmedName) {
      setFormError('Project name is required.')
      return
    }

    const alreadyExists = projects.some(
      (project) => project.name.toLowerCase() === trimmedName.toLowerCase()
    )

    if (alreadyExists) {
      setFormError('A project with this name already exists.')
      return
    }

    const newProject: Project = {
      name: trimmedName,
      description: projectDescription.trim() || 'New project',
      status: 'Planning',
      progress: 0,
      color: 'bg-cyan-400',
    }

    setProjects((previousProjects) => [
      ...previousProjects,
      newProject,
    ])

    setProjectName('')
    setProjectDescription('')
    setFormError('')
    setShowCreateModal(false)
    setActiveNav('Projects')
  }

  const closeCreateModal = () => {
    setShowCreateModal(false)
    setProjectName('')
    setProjectDescription('')
    setFormError('')
  }

  return (
    <div className="min-h-screen bg-[#090d18] text-slate-100 md:flex">

      {/* Sidebar */}
      <aside className="w-full border-b border-white/10 bg-[#0d1322] md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-b-0 md:border-r">

        <div className="flex h-20 items-center gap-3 border-b border-white/10 px-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
            <Bot size={24} />
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">
              ICPM <span className="text-cyan-400">AI</span>
            </h1>
            <p className="text-[10px] tracking-[0.2em] text-slate-500">
              INTELLIGENT PLATFORM
            </p>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Workspace
          </p>

          <nav className="space-y-1">
            {navigation.map(({ label, icon: Icon }) => (
              <button
                key={label}
                onClick={() => setActiveNav(label)}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${activeNav === label
                    ? 'bg-cyan-400/10 font-medium text-cyan-300'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
              >
                <Icon size={18} />
                {label}
              </button>
            ))}
          </nav>

          <p className="mb-3 mt-9 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Management
          </p>

          <nav className="space-y-1">
            <button
              onClick={() => setActiveNav('Monitoring')}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm ${activeNav === 'Monitoring'
                  ? 'bg-cyan-400/10 text-cyan-300'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Activity size={18} />
              Monitoring
            </button>

            <button
              onClick={() => setActiveNav('Settings')}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm ${activeNav === 'Settings'
                  ? 'bg-cyan-400/10 text-cyan-300'
                  : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`}
            >
              <Settings size={18} />
              Settings
            </button>
          </nav>
        </div>

        <div className="m-4 rounded-2xl border border-cyan-400/15 bg-cyan-400/5 p-4">
          <div className="mb-2 flex items-center gap-2 text-cyan-300">
            <Zap size={16} />
            <span className="text-xs font-semibold">MVP Workspace</span>
          </div>

          <p className="text-xs leading-5 text-slate-400">
            Your AI development platform is being configured.
          </p>

          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-1/4 rounded-full bg-cyan-400" />
          </div>

          <p className="mt-2 text-[10px] text-slate-500">
            Foundation phase
          </p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="min-w-0 flex-1 md:ml-64">

        {/* Header */}
        <header className="flex h-20 items-center justify-between border-b border-white/10 px-5 md:px-9">

          <div>
            <p className="text-xs text-slate-500">
              Workspace / {activeNav}
            </p>
            <h2 className="mt-1 text-lg font-semibold">
              {activeNav}
            </h2>
          </div>

          <div className="flex items-center gap-3">

            <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 sm:flex">
              <Search size={15} className="text-slate-500" />

              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search projects..."
                className="w-32 bg-transparent text-xs outline-none placeholder:text-slate-500"
              />

              <span className="text-[10px] text-slate-600">
                ⌘ K
              </span>
            </div>

            <button
              aria-label="Notifications"
              onClick={() => alert('No new notifications.')}
              className="rounded-xl border border-white/10 p-2.5 text-slate-400 hover:text-white"
            >
              <Bell size={17} />
            </button>

            <div className="flex items-center gap-2 border-l border-white/10 pl-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-bold text-cyan-300">
                BA
              </div>

              <div className="hidden sm:block">
                <p className="text-xs font-medium">Bilal Ahmed</p>
                <p className="text-[10px] text-slate-500">
                  Administrator
                </p>
              </div>

              <ChevronDown size={14} className="text-slate-500" />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-8 p-5 md:p-9">

          {/* Hero */}
          <section className="relative overflow-hidden rounded-3xl border border-cyan-400/15 bg-gradient-to-br from-[#14283a] via-[#101d30] to-[#111525] p-7 md:p-10">

            <div className="pointer-events-none absolute -right-16 -top-28 h-72 w-72 rounded-full bg-cyan-400/10 blur-3xl" />

            <div className="relative max-w-2xl">

              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-[11px] font-medium text-cyan-300">
                <Sparkles size={13} />
                AI-POWERED DEVELOPMENT
              </div>

              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                Turn your ideas into{' '}
                <span className="text-cyan-300">
                  working software.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-400">
                Plan, generate, test and deploy applications through
                an intelligent, approval-driven development workflow.
              </p>

              <button
                onClick={() => setShowCreateModal(true)}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
              >
                <Plus size={17} />
                Create new project
              </button>
            </div>

            <div className="absolute bottom-8 right-10 hidden h-40 w-40 items-center justify-center rounded-full border border-cyan-300/10 md:flex">
              <div className="absolute h-28 w-28 rounded-full border border-cyan-300/20" />

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300 shadow-[0_0_50px_rgba(34,211,238,0.12)]">
                <Bot size={34} />
              </div>
            </div>
          </section>

          {/* Workspace Metrics */}
          <section>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="font-semibold">
                  Workspace overview
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Your development activity at a glance
                </p>
              </div>

              <span className="text-[11px] text-slate-500">
                Demo data
              </span>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              {[
                {
                  label: 'Total projects',
                  value: String(projects.length).padStart(2, '0'),
                  icon: FolderKanban,
                  color: 'text-cyan-300',
                  bg: 'bg-cyan-300/10',
                },
                {
                  label: 'AI workflows',
                  value: '12',
                  icon: Workflow,
                  color: 'text-violet-300',
                  bg: 'bg-violet-300/10',
                },
                {
                  label: 'Successful builds',
                  value: '08',
                  icon: CheckCircle2,
                  color: 'text-emerald-300',
                  bg: 'bg-emerald-300/10',
                },
                {
                  label: 'Active environments',
                  value: '02',
                  icon: Terminal,
                  color: 'text-amber-300',
                  bg: 'bg-amber-300/10',
                },
              ].map(({ label, value, icon: Icon, color, bg }) => (
                <div
                  key={label}
                  className="rounded-2xl border border-white/[0.07] bg-[#101727] p-5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">
                      {label}
                    </span>

                    <span className={`rounded-xl p-2 ${bg} ${color}`}>
                      <Icon size={17} />
                    </span>
                  </div>

                  <p className="mt-4 text-3xl font-bold tracking-tight">
                    {value}
                  </p>

                  <p className="mt-1 text-[10px] text-slate-500">
                    {label === 'Total projects'
                      ? 'Saved workspace projects'
                      : 'Illustrative workspace metrics'}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Projects and AI Activity */}
          <section className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">

            {/* Recent Projects */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#101727] p-5 md:p-6">

              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">
                    Recent projects
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Track your application development
                  </p>
                </div>

                <button
                  onClick={() => setActiveNav('Projects')}
                  className="flex items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200"
                >
                  View all
                  <ArrowUpRight size={14} />
                </button>
              </div>

              <div className="space-y-5">

                {filteredProjects.length > 0 ? (
                  filteredProjects.map((project) => (
                    <div
                      key={project.name}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between gap-3">

                        <div>
                          <h4 className="text-sm font-semibold">
                            {project.name}
                          </h4>

                          <p className="mt-1 text-xs text-slate-500">
                            {project.description}
                          </p>
                        </div>

                        <span className="whitespace-nowrap rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-slate-400">
                          {project.status}
                        </span>
                      </div>

                      <div className="mt-4 flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <div
                            className={`h-full rounded-full ${project.color}`}
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>

                        <span className="text-[10px] text-slate-400">
                          {project.progress}%
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="rounded-xl border border-dashed border-white/10 p-8 text-center">
                    <FolderKanban
                      size={28}
                      className="mx-auto text-slate-500"
                    />
                    <p className="mt-3 text-sm text-slate-300">
                      No projects found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try another search or create a new project.
                    </p>
                  </div>
                )}
              </div>

              {activeNav === 'Projects' && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-cyan-400/30 py-3 text-sm text-cyan-300 hover:bg-cyan-400/5"
                >
                  <Plus size={16} />
                  Add another project
                </button>
              )}
            </div>

            {/* AI Activity */}
            <div className="rounded-2xl border border-white/[0.07] bg-[#101727] p-5 md:p-6">

              <div className="mb-6">
                <h3 className="font-semibold">
                  AI activity
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Recent workflow events · Demo data
                </p>
              </div>

              <div className="space-y-6">
                {activities.map(
                  ({ title, detail, time, icon: Icon, color }) => (
                    <div key={title} className="flex gap-3">
                      <div className={`mt-0.5 ${color}`}>
                        <Icon size={18} />
                      </div>

                      <div>
                        <p className="text-xs font-medium leading-5">
                          {title}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-500">
                          {detail}
                        </p>
                        <p className="mt-2 text-[10px] text-slate-600">
                          {time}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>

              <div className="mt-7 rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <CircleHelp size={15} />
                  Workflow events are currently illustrative.
                </div>
              </div>
            </div>
          </section>

          {/* Other navigation sections */}
          {activeNav !== 'Overview' && activeNav !== 'Projects' && (
            <section className="rounded-2xl border border-white/[0.07] bg-[#101727] p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                {activeNav === 'AI Workflows' && <Workflow size={26} />}
                {activeNav === 'Code Generation' && <Code2 size={26} />}
                {activeNav === 'Environments' && <Cloud size={26} />}
                {activeNav === 'Monitoring' && <Activity size={26} />}
                {activeNav === 'Settings' && <Settings size={26} />}
              </div>

              <h3 className="mt-4 text-lg font-semibold">
                {activeNav}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-400">
                This module is planned for a future development phase.
                Its functionality will be implemented as the ICPM AI
                platform evolves.
              </p>

              <span className="mt-5 inline-block rounded-full border border-amber-400/20 bg-amber-400/5 px-3 py-1.5 text-xs text-amber-300">
                Coming in a future phase
              </span>
            </section>
          )}

          {/* Footer */}
          <footer className="flex flex-col justify-between gap-2 border-t border-white/[0.07] pt-5 text-[10px] text-slate-600 sm:flex-row">
            <span>
              ICPM AI · Intelligent development platform
            </span>
            <span>
              Foundation phase · Frontend prototype
            </span>
          </footer>
        </div>
      </main>

      {/* Create Project Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCreateModal()
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#101727] p-6 shadow-2xl">

            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">
                  Create new project
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Start a new software project.
                </p>
              </div>

              <button
                type="button"
                onClick={closeCreateModal}
                aria-label="Close modal"
                className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">

              <div>
                <label className="mb-2 block text-xs text-slate-300">
                  Project name *
                </label>

                <input
                  required
                  autoFocus
                  value={projectName}
                  onChange={(event) => {
                    setProjectName(event.target.value)
                    setFormError('')
                  }}
                  placeholder="e.g. My SaaS Platform"
                  className="w-full rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-xs text-slate-300">
                  Description
                </label>

                <textarea
                  value={projectDescription}
                  onChange={(event) =>
                    setProjectDescription(event.target.value)
                  }
                  placeholder="Describe your project..."
                  rows={3}
                  className="w-full resize-none rounded-xl border border-white/10 bg-[#090d18] px-4 py-3 text-sm outline-none focus:border-cyan-400"
                />
              </div>

              {formError && (
                <p className="text-xs text-red-400">
                  {formError}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={closeCreateModal}
                  className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-slate-300 hover:bg-white/5"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-300"
                >
                  Create Project
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
