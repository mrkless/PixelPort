import { useState } from 'react'
import { useBuilderStore } from '../../store/builderStore'
import { ChevronDown, ChevronRight, User, BookOpen, Briefcase, GraduationCap, Phone, Palette, Plus, Trash2 } from 'lucide-react'

const Accordion = ({ title, icon: Icon, defaultOpen = false, children }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-white/5 last:border-0 relative">
      <button 
        className="w-full flex items-center justify-between p-5 hover:bg-white/5 transition-colors group"
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className="flex items-center gap-3 text-white font-semibold">
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-purple-500/30 group-hover:text-purple-400 transition-colors">
            <Icon size={16} className="text-gray-400 group-hover:text-purple-400" />
          </div>
          {title}
        </div>
        {isOpen ? <ChevronDown size={16} className="text-gray-400" /> : <ChevronRight size={16} className="text-gray-400" />}
      </button>
      {isOpen && <div className="p-5 pt-0 bg-transparent relative z-0">{children}</div>}
    </div>
  )
}

export default function FormPanel() {
  const { data, settings, updateBasicInfo, addSkill, removeSkill, addProject, updateProject, removeProject, addExperience, updateExperience, removeExperience, addEducation, updateEducation, removeEducation, updateContact, setSettings } = useBuilderStore()
  
  const [newSkill, setNewSkill] = useState('')

  return (
    <div className="flex flex-col h-full bg-transparent text-white">
      <div className="p-6 border-b border-white/10 bg-[#0a0a0a] sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white tracking-tight">Content</h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">Data Structure</p>
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto custom-scrollbar">
        <Accordion title="Basic Info" icon={User} defaultOpen={true}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Full Name</label>
              <input type="text" value={data.basicInfo.name} onChange={e => updateBasicInfo({ name: e.target.value })} className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Professional Title</label>
              <input type="text" value={data.basicInfo.title} onChange={e => updateBasicInfo({ title: e.target.value })} className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Bio</label>
              <textarea value={data.basicInfo.bio} onChange={e => updateBasicInfo({ bio: e.target.value })} className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none h-28 resize-none transition-all" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Profile Image URL</label>
              <input type="text" value={data.basicInfo.profileImage} onChange={e => updateBasicInfo({ profileImage: e.target.value })} placeholder="https://..." className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 outline-none transition-all placeholder-gray-600" />
            </div>
          </div>
        </Accordion>

        <Accordion title="Skills" icon={BookOpen}>
          <div className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {data.skills.map((skill, index) => (
                <span key={index} className="inline-flex items-center gap-1.5 bg-purple-500/10 text-purple-300 px-3 py-1.5 rounded-lg text-sm font-medium border border-purple-500/20">
                  {skill}
                  <button onClick={() => removeSkill(index)} className="hover:text-red-400 transition-colors ml-1"><Trash2 size={14} /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newSkill} 
                onChange={e => setNewSkill(e.target.value)} 
                onKeyDown={e => { if (e.key === 'Enter' && newSkill.trim()) { addSkill(newSkill.trim()); setNewSkill('') } }}
                placeholder="Add a new skill..." 
                className="flex-1 p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all placeholder-gray-600" 
              />
              <button 
                onClick={() => { if (newSkill.trim()) { addSkill(newSkill.trim()); setNewSkill('') } }}
                className="p-3 bg-white/5 border border-white/10 text-white rounded-xl hover:bg-white/10 hover:border-purple-500/30 transition-all"
                title="Add Skill"
              >
                <Plus size={18} />
              </button>
            </div>
          </div>
        </Accordion>

        <Accordion title="Projects" icon={Briefcase}>
          <div className="space-y-4">
            {data.projects.map((project, index) => (
              <div key={project.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl relative group hover:border-white/20 transition-all">
                <button onClick={() => removeProject(project.id)} className="absolute -top-2 -right-2 text-gray-400 hover:text-red-400 bg-[#151515] hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded-full p-2 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                <div className="space-y-3">
                  <input type="text" value={project.title} onChange={e => updateProject(project.id, { title: e.target.value })} placeholder="Project Title" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 transition-all font-semibold" />
                  <textarea value={project.description} onChange={e => updateProject(project.id, { description: e.target.value })} placeholder="Description" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 h-20 resize-none transition-all" />
                  <input type="text" value={project.techStack} onChange={e => updateProject(project.id, { techStack: e.target.value })} placeholder="Tech Stack (e.g. React, Node.js)" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 transition-all" />
                </div>
              </div>
            ))}
            <button 
              onClick={() => addProject({ title: '', description: '', techStack: '', image: '' })}
              className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-white/10 rounded-2xl text-sm font-bold text-gray-400 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all"
            >
              <Plus size={18} /> Add Project
            </button>
          </div>
        </Accordion>

        <Accordion title="Experience" icon={Briefcase}>
          <div className="space-y-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="p-4 bg-white/5 border border-white/10 rounded-2xl relative group hover:border-white/20 transition-all">
                <button onClick={() => removeExperience(exp.id)} className="absolute -top-2 -right-2 text-gray-400 hover:text-red-400 bg-[#151515] hover:bg-red-500/10 border border-white/10 hover:border-red-500/30 rounded-full p-2 transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14} /></button>
                <div className="space-y-3">
                  <input type="text" value={exp.role || ''} onChange={e => updateExperience(exp.id, { role: e.target.value })} placeholder="Role" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 transition-all font-semibold" />
                  <input type="text" value={exp.company || ''} onChange={e => updateExperience(exp.id, { company: e.target.value })} placeholder="Company" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 transition-all" />
                  <input type="text" value={exp.duration || ''} onChange={e => updateExperience(exp.id, { duration: e.target.value })} placeholder="Duration (e.g. 2021 - Present)" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 transition-all" />
                  <textarea value={exp.description || ''} onChange={e => updateExperience(exp.id, { description: e.target.value })} placeholder="Description" className="w-full p-3 bg-[#0a0a0a] border border-white/5 rounded-xl text-sm text-white outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 placeholder-gray-600 h-20 resize-none transition-all" />
                </div>
              </div>
            ))}
            <button 
              onClick={() => addExperience({ role: '', company: '', duration: '', description: '' })}
              className="w-full flex items-center justify-center gap-2 p-4 border-2 border-dashed border-white/10 rounded-2xl text-sm font-bold text-gray-400 hover:text-purple-400 hover:border-purple-500/30 hover:bg-purple-500/5 transition-all"
            >
              <Plus size={18} /> Add Experience
            </button>
          </div>
        </Accordion>

        <Accordion title="Contact" icon={Phone}>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Email</label>
              <input type="email" value={data.contact.email} onChange={e => updateContact({ email: e.target.value })} className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all placeholder-gray-600" />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-1.5 uppercase tracking-wide">Phone</label>
              <input type="text" value={data.contact.phone || ''} onChange={e => updateContact({ phone: e.target.value })} className="w-full p-3 bg-[#111] border border-white/10 rounded-xl text-sm text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all placeholder-gray-600" />
            </div>
          </div>
        </Accordion>

        <Accordion title="Theme Settings" icon={Palette}>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-3 uppercase tracking-wide">Primary Color</label>
              <div className="flex flex-wrap gap-3">
                {['#9333ea', '#3b82f6', '#8b5cf6', '#f43f5e', '#f59e0b', '#10b981', '#0ea5e9'].map(color => (
                  <button 
                    key={color} 
                    onClick={() => setSettings({ theme: { ...settings.theme, primaryColor: color } })}
                    className={`w-10 h-10 rounded-full border-2 transition-all shadow-lg ${settings.theme.primaryColor === color ? 'border-white scale-110 shadow-[0_0_15px_rgba(255,255,255,0.3)]' : 'border-transparent hover:scale-105'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            
            <div>
              <label className="block text-xs font-bold text-gray-400 mb-3 uppercase tracking-wide">Typography</label>
              <select 
                value={settings.theme.font || 'sans'} 
                onChange={e => setSettings({ theme: { ...settings.theme, font: e.target.value } })}
                className="w-full p-3 border border-white/10 rounded-xl text-sm bg-[#111] text-white focus:ring-2 focus:ring-purple-500/50 outline-none transition-all cursor-pointer"
              >
                <option value="sans">Plus Jakarta Sans (Modern Sans)</option>
                <option value="serif">Outfit (Premium Display)</option>
                <option value="mono">Space Mono (Developer Code)</option>
              </select>
            </div>
          </div>
        </Accordion>
        
        <div className="h-16"></div> {/* Bottom padding */}
      </div>
    </div>
  )
}
