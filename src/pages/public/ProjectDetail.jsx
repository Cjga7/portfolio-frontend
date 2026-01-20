import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Ruler, User } from 'lucide-react';
import { publicApi } from '../../lib/api';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  const storageUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';

  useEffect(() => {
    loadProject();
  }, [slug]);

  const loadProject = async () => {
    try {
      const response = await publicApi.getProject(slug);
      setProject(response.data.data);
    } catch (error) {
      console.error('Error loading project:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container-custom py-16">
          <div className="animate-pulse">
            <div className="h-8 bg-neutral-200 rounded w-1/4 mb-8" />
            <div className="aspect-video bg-neutral-200 rounded mb-8" />
            <div className="h-10 bg-neutral-200 rounded w-1/2 mb-4" />
            <div className="h-6 bg-neutral-200 rounded w-3/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-medium text-neutral-900">Proyecto no encontrado</h1>
          <Link to="/proyectos" className="mt-4 btn-primary inline-flex">
            Volver a proyectos
          </Link>
        </div>
      </div>
    );
  }

  const images = project.images || [];
  const currentImage = images[selectedImage];

  return (
    <div className="pt-20">
      <div className="container-custom py-8">
        <Link 
          to="/proyectos" 
          className="inline-flex items-center gap-2 text-neutral-600 hover:text-neutral-900 transition-colors"
        >
          <ArrowLeft size={20} />
          Volver a proyectos
        </Link>
      </div>

      {/* Galería principal */}
      {images.length > 0 && (
        <section className="container-custom mb-12">
          <div className="aspect-video bg-neutral-200 overflow-hidden">
            <img
              src={`${storageUrl}/${currentImage.path}`}
              alt={currentImage.alt || project.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {images.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={`flex-shrink-0 w-24 h-24 overflow-hidden border-2 transition-colors ${
                    selectedImage === index ? 'border-neutral-900' : 'border-transparent'
                  }`}
                >
                  <img
                    src={`${storageUrl}/${image.path}`}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Info del proyecto */}
      <section className="container-custom pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <span className="text-sm font-medium text-neutral-500">
              {project.category?.name}
            </span>
            <h1 className="mt-2 font-display text-4xl md:text-5xl font-medium text-neutral-900">
              {project.title}
            </h1>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed">
              {project.description}
            </p>
            {project.details && (
              <div className="mt-8 prose prose-neutral max-w-none">
                <p className="whitespace-pre-line">{project.details}</p>
              </div>
            )}
          </div>

          <div className="space-y-6">
            {project.year && (
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500">Año</p>
                  <p className="font-medium">{project.year}</p>
                </div>
              </div>
            )}
            {project.location && (
              <div className="flex items-center gap-3">
                <MapPin size={20} className="text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500">Ubicación</p>
                  <p className="font-medium">{project.location}</p>
                </div>
              </div>
            )}
            {project.area && (
              <div className="flex items-center gap-3">
                <Ruler size={20} className="text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500">Área</p>
                  <p className="font-medium">{project.area}</p>
                </div>
              </div>
            )}
            {project.client && (
              <div className="flex items-center gap-3">
                <User size={20} className="text-neutral-400" />
                <div>
                  <p className="text-sm text-neutral-500">Cliente</p>
                  <p className="font-medium">{project.client}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}