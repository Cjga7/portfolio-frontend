import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Instagram, Linkedin, Mail } from 'lucide-react';
import { publicApi } from '../../lib/api';

export default function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);

  const storageUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';

  useEffect(() => {
    loadAbout();
  }, []);

  const loadAbout = async () => {
    try {
      const response = await publicApi.getAbout();
      setAbout(response.data.data);
    } catch (error) {
      console.error('Error loading about:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="pt-20 min-h-screen">
        <div className="container-custom py-16">
          <p>Cargando...</p>
        </div>
      </div>
    );
  }

  if (!about) {
    return (
      <div className="pt-20 min-h-screen flex items-center justify-center">
        <p className="text-neutral-500">No hay informacion disponible.</p>
      </div>
    );
  }

  const photoUrl = about.photo ? storageUrl + '/' + about.photo : null;

  return (
    <div className="pt-20">
      <section className="py-16 lg:py-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {photoUrl && (
              <div className="aspect-[4/5] bg-neutral-200 overflow-hidden">
                <img
                  src={photoUrl}
                  alt={about.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div>
              <h1 className="font-display text-4xl md:text-5xl font-medium text-neutral-900">
                {about.name}
              </h1>
              
              {about.title && (
                <p className="mt-2 text-xl text-neutral-600">{about.title}</p>
              )}

              <div className="mt-8 text-neutral-600 leading-relaxed whitespace-pre-line">
                {about.bio}
              </div>

              <div className="mt-8 flex gap-4">
                {about.instagram && (
                  <a href={about.instagram} target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-100 hover:bg-neutral-200 transition-colors rounded-full">
                    <Instagram size={20} />
                  </a>
                )}
                {about.linkedin && (
                  <a href={about.linkedin} target="_blank" rel="noopener noreferrer" className="p-3 bg-neutral-100 hover:bg-neutral-200 transition-colors rounded-full">
                    <Linkedin size={20} />
                  </a>
                )}
                {about.email && (
                  <a href={'mailto:' + about.email} className="p-3 bg-neutral-100 hover:bg-neutral-200 transition-colors rounded-full">
                    <Mail size={20} />
                  </a>
                )}
              </div>

              <Link to="/contacto" className="mt-8 btn-primary inline-flex">
                Contactar
                <ArrowRight size={20} className="ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}