import { Link } from 'react-router-dom'

interface Props {
  project: {
    _id: string
    title: string
    category: string
    coverImage: string
  }
  variant?: 'carousel' | 'grid'
}

export default function ProjectCard({ project, variant = 'carousel' }: Props) {
  const isCarousel = variant === 'carousel'

  return (
    <Link
      to={`/proyectos/${project._id}`}
      className={`group block relative overflow-hidden rounded-2xl flex-shrink-0 ${
        isCarousel ? 'w-[300px] md:w-[340px] aspect-[3/4]' : 'w-full aspect-[3/4]'
      }`}
    >
      <img
        src={project.coverImage}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-sand-950/80 via-sand-900/20 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />

      {/* Content at bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 translate-y-1 group-hover:translate-y-0 transition-transform duration-500">
        <p className="text-[10px] tracking-[0.25em] uppercase text-sand-300/80 mb-2 font-medium">
          {project.category}
        </p>
        <h3 className="font-heading text-2xl md:text-[1.7rem] font-semibold text-white leading-tight">
          {project.title}
        </h3>
      </div>
    </Link>
  )
}
