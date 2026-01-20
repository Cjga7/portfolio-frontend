import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { publicApi } from '../../lib/api';
import ProjectCard from '../../components/public/ProjectCard';

export default function Projects() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const activeCategory = searchParams.get('categoria') || 'todos';

  useEffect(() => {
    loadCategories();
  }, []);

  useEffect(() => {
    loadProjects();
  }, [activeCategory]);

  const loadCategories = async () => {
    try {
      const response = await publicApi.getCategories();
      setCategories(response.data.data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProjects = async () => {
    setLoading(true);
    try {
      const params = activeCategory !== 'todos' ? { category: activeCategory } : {};
      const response = await publicApi.getProjects(params);
      setProjects(response.data.data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (slug) => {
    if (slug === 'todos') {
      setSearchParams({});
    } else {
      setSearchParams({ categoria: slug });
    }
  };

  return (
    <div className="pt-20">
      <section className="py-16 bg-neutral-100">
        <div className="container-custom">
          <h1 className="font-display text-5xl md:text-6xl font-medium text-neutral-900">
            Proyectos
          </h1>
          <p className="mt-4 text-xl text-neutral-600 max-w-2xl">
            Explora mi portafolio de proyectos arquitectónicos.
          </p>
        </div>
      </section>

      <section className="py-6 border-b border-neutral-200 sticky top-20 bg-neutral-50/90 backdrop-blur-md z-40">
        <div className="container-custom">
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => handleCategoryChange('todos')}
              className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                activeCategory === 'todos'
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
              }`}
            >
              Todos
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => handleCategoryChange(category.slug)}
                className={`px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  activeCategory === category.slug
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-200 text-neutral-600 hover:bg-neutral-300'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container-custom">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] bg-neutral-200 rounded" />
                  <div className="mt-4 h-6 bg-neutral-200 rounded w-3/4" />
                  <div className="mt-2 h-4 bg-neutral-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-neutral-500 text-lg">
                No hay proyectos en esta categoría.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}