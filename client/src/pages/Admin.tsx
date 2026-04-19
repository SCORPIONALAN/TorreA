import { useEffect, useState } from 'react'
import { Trash2, Plus, Save, LogIn, Image, X } from 'lucide-react'
import { authApi, projectsApi, uploadApi, type Project, type ProjectInput } from '../lib/api'

const EMPTY_PROJECT: ProjectInput = {
  title: '',
  category: 'Residencial',
  description: '',
  location: '',
  year: new Date().getFullYear().toString(),
  area: '',
  coverImage: '',
  images: [],
}

export default function Admin() {
  const [token, setToken] = useState(localStorage.getItem('admin_token') || '')
  const [loginForm, setLoginForm] = useState({ username: '', password: '' })
  const [projects, setProjects] = useState<Project[]>([])
  const [editing, setEditing] = useState<(ProjectInput & { id?: string }) | null>(null)
  const [uploading, setUploading] = useState(false)

  const isAuth = !!token

  const login = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const { token: t } = await authApi.login(loginForm.username, loginForm.password)
      setToken(t)
      localStorage.setItem('admin_token', t)
    } catch {
      alert('Credenciales incorrectas')
    }
  }

  const logout = () => {
    setToken('')
    localStorage.removeItem('admin_token')
  }

  const fetchProjects = async () => {
    try {
      setProjects(await projectsApi.getAll())
    } catch {}
  }

  useEffect(() => {
    if (isAuth) fetchProjects()
  }, [isAuth])

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>, field: 'cover' | 'gallery') => {
    const files = Array.from(e.target.files || [])
    if (!files.length) return
    setUploading(true)
    try {
      const urls = await uploadApi.images(files)
      if (field === 'cover') {
        setEditing(prev => prev ? { ...prev, coverImage: urls[0] } : prev)
      } else {
        setEditing(prev => prev ? { ...prev, images: [...(prev.images || []), ...urls] } : prev)
      }
    } catch {
      alert('Error al subir imagen')
    } finally {
      setUploading(false)
    }
  }

  const removeGalleryImage = (index: number) => {
    setEditing(prev => {
      if (!prev) return prev
      const imgs = [...(prev.images || [])]
      imgs.splice(index, 1)
      return { ...prev, images: imgs }
    })
  }

  const saveProject = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editing) return
    try {
      if (editing.id) {
        await projectsApi.update(editing.id, editing)
      } else {
        await projectsApi.create(editing as ProjectInput)
      }
      setEditing(null)
      fetchProjects()
    } catch {
      alert('Error al guardar proyecto')
    }
  }

  const deleteProject = async (id: string) => {
    if (!confirm('¿Eliminar este proyecto?')) return
    try {
      await projectsApi.remove(id)
      fetchProjects()
    } catch {
      alert('Error al eliminar')
    }
  }

  if (!isAuth) {
    return (
      <section className="pt-32 pb-24 px-6 flex justify-center">
        <form onSubmit={login} className="w-full max-w-sm space-y-6">
          <div className="text-center mb-8">
            <h1 className="font-heading text-3xl font-light text-sand-800">Panel de Administración</h1>
            <p className="text-sand-400 text-sm mt-2">Ingresa tus credenciales</p>
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Usuario</label>
            <input
              type="text"
              required
              value={loginForm.username}
              onChange={e => setLoginForm({ ...loginForm, username: e.target.value })}
              className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Contraseña</label>
            <input
              type="password"
              required
              value={loginForm.password}
              onChange={e => setLoginForm({ ...loginForm, password: e.target.value })}
              className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 px-8 py-3 bg-sand-800 text-sand-50 text-sm tracking-widest uppercase hover:bg-sand-900 transition-colors"
          >
            Ingresar <LogIn size={14} />
          </button>
        </form>
      </section>
    )
  }

  return (
    <section className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h1 className="font-heading text-3xl font-light text-sand-800">Administrar Proyectos</h1>
        <div className="flex gap-4">
          <button
            onClick={() => setEditing({ ...EMPTY_PROJECT })}
            className="flex items-center gap-2 px-6 py-2 bg-sand-800 text-sand-50 text-xs tracking-widest uppercase hover:bg-sand-900 transition-colors"
          >
            <Plus size={14} /> Nuevo
          </button>
          <button
            onClick={logout}
            className="px-4 py-2 border border-sand-300 text-sand-500 text-xs tracking-widest uppercase hover:border-sand-600 transition-colors"
          >
            Salir
          </button>
        </div>
      </div>

      {/* Project list */}
      {!editing && (
        <div className="space-y-4">
          {projects.map(p => (
            <div
              key={p.id}
              className="flex items-center gap-4 p-4 border border-sand-200 hover:border-sand-400 transition-colors"
            >
              {p.coverImage ? (
                <img src={p.coverImage} alt={p.title} className="w-20 h-14 object-cover flex-shrink-0" />
              ) : (
                <div className="w-20 h-14 bg-sand-100 flex-shrink-0 flex items-center justify-center">
                  <Image size={18} className="text-sand-300" />
                </div>
              )}
              <div className="flex-1 min-w-0">
                <h3 className="font-heading text-lg text-sand-800 truncate">{p.title}</h3>
                <p className="text-xs text-sand-400">{p.category} · {p.location} · {p.year}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing(p)}
                  className="px-4 py-2 border border-sand-300 text-sand-600 text-xs tracking-widest uppercase hover:bg-sand-100 transition-colors"
                >
                  Editar
                </button>
                <button
                  onClick={() => deleteProject(p.id)}
                  className="p-2 text-sand-400 hover:text-red-600 transition-colors"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
          {projects.length === 0 && (
            <p className="text-center text-sand-400 py-8">No hay proyectos. Crea uno nuevo.</p>
          )}
        </div>
      )}

      {/* Editor */}
      {editing && (
        <form onSubmit={saveProject} className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-heading text-2xl text-sand-800">
              {editing.id ? 'Editar Proyecto' : 'Nuevo Proyecto'}
            </h2>
            <button type="button" onClick={() => setEditing(null)} className="text-sand-400 hover:text-sand-700">
              <X size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Título *</label>
              <input
                type="text"
                required
                value={editing.title}
                onChange={e => setEditing({ ...editing, title: e.target.value })}
                className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Categoría</label>
              <select
                value={editing.category}
                onChange={e => setEditing({ ...editing, category: e.target.value })}
                className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
              >
                <option>Residencial</option>
                <option>Comercial</option>
                <option>Cultural</option>
                <option>Corporativo</option>
                <option>Patrimonio</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Ubicación</label>
              <input
                type="text"
                value={editing.location}
                onChange={e => setEditing({ ...editing, location: e.target.value })}
                className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Año</label>
              <input
                type="text"
                value={editing.year}
                onChange={e => setEditing({ ...editing, year: e.target.value })}
                className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Superficie</label>
              <input
                type="text"
                value={editing.area}
                onChange={e => setEditing({ ...editing, area: e.target.value })}
                className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Descripción</label>
            <textarea
              rows={5}
              value={editing.description}
              onChange={e => setEditing({ ...editing, description: e.target.value })}
              className="w-full bg-transparent border-b border-sand-300 py-3 text-sand-800 focus:border-sand-600 focus:outline-none resize-none"
            />
          </div>

          {/* Cover image */}
          <div>
            <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Imagen de portada</label>
            {editing.coverImage && (
              <img src={editing.coverImage} alt="Cover" className="w-48 h-32 object-cover mb-3" />
            )}
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-sand-300 text-sand-600 text-xs tracking-widest uppercase cursor-pointer hover:bg-sand-100 transition-colors">
              <Image size={14} /> {uploading ? 'Subiendo...' : 'Subir portada'}
              <input type="file" accept="image/*" className="hidden" onChange={e => handleUpload(e, 'cover')} />
            </label>
          </div>

          {/* Gallery */}
          <div>
            <label className="block text-xs tracking-widest uppercase text-sand-400 mb-2">Galería</label>
            <div className="flex flex-wrap gap-3 mb-3">
              {(editing.images || []).map((img: string, i: number) => (
                <div key={i} className="relative group">
                  <img src={img} alt="" className="w-24 h-16 object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(i)}
                    className="absolute top-0 right-0 bg-red-600 text-white p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X size={12} />
                  </button>
                </div>
              ))}
            </div>
            <label className="inline-flex items-center gap-2 px-4 py-2 border border-sand-300 text-sand-600 text-xs tracking-widest uppercase cursor-pointer hover:bg-sand-100 transition-colors">
              <Image size={14} /> {uploading ? 'Subiendo...' : 'Agregar imágenes'}
              <input type="file" accept="image/*" multiple className="hidden" onChange={e => handleUpload(e, 'gallery')} />
            </label>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-8 py-3 bg-sand-800 text-sand-50 text-sm tracking-widest uppercase hover:bg-sand-900 transition-colors"
          >
            <Save size={14} /> Guardar proyecto
          </button>
        </form>
      )}
    </section>
  )
}
