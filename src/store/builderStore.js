import { create } from 'zustand'

const initialPortfolioData = {
  basicInfo: {
    name: 'Your Name',
    title: 'Your Professional Title',
    bio: 'Write a short bio about yourself.',
    profileImage: ''
  },
  skills: ['React', 'JavaScript', 'TailwindCSS'],
  projects: [
    { id: 1, title: 'Project 1', description: 'Description here', techStack: 'React', image: '' }
  ],
  experience: [],
  education: [],
  contact: { email: '', phone: '', socialLinks: [] }
}

const initialSettings = {
  theme: {
    primaryColor: '#10b981',
    font: 'sans',
    layout: 'grid'
  }
}

export const useBuilderStore = create((set, get) => ({
  data: initialPortfolioData,
  settings: initialSettings,
  id: null,
  isSaving: false,
  
  setData: (newData) => set({ data: { ...get().data, ...newData } }),
  setSettings: (newSettings) => set({ settings: { ...get().settings, ...newSettings } }),
  
  updateBasicInfo: (info) => set((state) => ({ data: { ...state.data, basicInfo: { ...state.data.basicInfo, ...info } } })),
  
  addSkill: (skill) => set((state) => ({ data: { ...state.data, skills: [...state.data.skills, skill] } })),
  removeSkill: (skillIndex) => set((state) => ({ data: { ...state.data, skills: state.data.skills.filter((_, i) => i !== skillIndex) } })),
  
  addProject: (project) => set((state) => ({ data: { ...state.data, projects: [...state.data.projects, { ...project, id: Date.now() }] } })),
  updateProject: (id, project) => set((state) => ({ data: { ...state.data, projects: state.data.projects.map(p => p.id === id ? { ...p, ...project } : p) } })),
  removeProject: (id) => set((state) => ({ data: { ...state.data, projects: state.data.projects.filter(p => p.id !== id) } })),
  
  addExperience: (exp) => set((state) => ({ data: { ...state.data, experience: [...state.data.experience, { ...exp, id: Date.now() }] } })),
  updateExperience: (id, exp) => set((state) => ({ data: { ...state.data, experience: state.data.experience.map(e => e.id === id ? { ...e, ...exp } : e) } })),
  removeExperience: (id) => set((state) => ({ data: { ...state.data, experience: state.data.experience.filter(e => e.id !== id) } })),

  addEducation: (edu) => set((state) => ({ data: { ...state.data, education: [...state.data.education, { ...edu, id: Date.now() }] } })),
  updateEducation: (id, edu) => set((state) => ({ data: { ...state.data, education: state.data.education.map(e => e.id === id ? { ...e, ...edu } : e) } })),
  removeEducation: (id) => set((state) => ({ data: { ...state.data, education: state.data.education.filter(e => e.id !== id) } })),

  updateContact: (contact) => set((state) => ({ data: { ...state.data, contact: { ...state.data.contact, ...contact } } })),

  loadPortfolio: (portfolio) => {
    set({
      id: portfolio.id,
      data: portfolio.data || initialPortfolioData,
      settings: portfolio.theme_settings || initialSettings
    })
  },
  
  resetStore: () => set({ data: initialPortfolioData, settings: initialSettings, id: null })
}))
