import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project, index = 0 }) {
  const storageUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';
  
  const coverImage = project.cover_image 
    ? `${storageUrl}/${project.cover_image.path}`
    : null;

  return (
    <Link 
      to={`/proyectos/${project.slug}`}
      className="group block"
    >
      <article>
        <div className="relative aspect-[4/3] overflow-hidden bg-neutral-200">
          {coverImage ? (
            <img
              src={coverImage}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-neutral-400">
              Sin imagen
            </div>
          )}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
          
          <div className="absolute top-4 right-4 p-2 bg-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight size={20} className="text-neutral-900" />
          </div>
        </div>

        <div className="mt-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="font-display text-xl font-medium text-neutral-900 group-hover:text-neutral-600 transition-colors">
              {project.title}
            </h3>
            {project.year && (
              <span className="text-sm text-neutral-500">{project.year}</span>
            )}
          </div>
          
          {project.category && (
            <p className="mt-1 text-sm text-neutral-500">
              {project.category.name}
            </p>
          )}
        </div>
      </article>
    </Link>
  );
}