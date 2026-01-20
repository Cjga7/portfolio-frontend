import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { publicApi } from '../../lib/api';
import ProjectCard from '../../components/public/ProjectCard';

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [projectsRes, aboutRes] = await Promise.all([
        publicApi.getProjects({ featured: true }),
        publicApi.getAbout(),
      ]);
      setFeaturedProjects(projectsRes.data.data?.slice(0, 4) || []);
      setAbout(aboutRes.data.data);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center pt-20">
        <div className="container-custom">
          <div className="max-w-4xl">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-medium text-neutral-900 leading-tight">
              Arquitectura<br />
              <span className="text-neutral-400">con propósito</span>
            </h1>
            <p className="mt-8 text-xl text-neutral-600 max-w-2xl">
              {about?.bio_short || 'Diseñando espacios que inspiran, conectan y transforman la manera en que vivimos.'}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/proyectos" className="btn-primary">
                Ver proyectos
                <ArrowRight size={20} className="ml-2" />
              </Link>
              <Link to="/contacto" className="btn-secondary">
                Contactar
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-24 bg-white">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-display text-4xl md:text-5xl font-medium text-neutral-900">
                Proyectos destacados
              </h2>
              <p className="mt-4 text-neutral-600">
                Una selección de trabajos recientes
              </p>
            </div>
            <Link 
              to="/proyectos" 
              className="hidden md:flex items-center gap-2 text-neutral-900 font-medium hover:text-neutral-600 transition-colors"
            >
              Ver todos
              <ArrowRight size={20} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="aspect-[4/3] bg-neutral-200 rounded" />
                  <div className="mt-4 h-6 bg-neutral-200 rounded w-3/4" />
                  <div className="mt-2 h-4 bg-neutral-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : featuredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {featuredProjects.map((project, index) => (
                <ProjectCard key={project.id} project={project} index={index} />
              ))}
            </div>
          ) : (
            <p className="text-center text-neutral-500 py-12">
              No hay proyectos destacados aún.
            </p>
          )}

          <div className="mt-12 text-center md:hidden">
            <Link to="/proyectos" className="btn-secondary">
              Ver todos los proyectos
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-neutral-900 text-white">
        <div className="container-custom text-center">
          <h2 className="font-display text-4xl md:text-5xl font-medium">
            ¿Tienes un proyecto en mente?
          </h2>
          <p className="mt-4 text-xl text-neutral-400">
            Me encantaría conocer tu visión y ayudarte a hacerla realidad.
          </p>
          <Link to="/contacto" className="mt-8 inline-flex items-center gap-2 bg-white text-neutral-900 px-8 py-4 font-medium hover:bg-neutral-100 transition-colors">
            Hablemos
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}