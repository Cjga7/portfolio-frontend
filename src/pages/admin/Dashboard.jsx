import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Folder, Grid, Mail, FileText } from 'lucide-react';
import { adminApi } from '../../lib/api';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await adminApi.getDashboard();
      setData(response.data.data);
    } catch (error) {
      console.error('Error loading dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <p>Cargando...</p>
      </div>
    );
  }

  const stats = [
    { label: 'Proyectos', value: data?.projects_count || 0, icon: Folder, color: 'bg-blue-500' },
    { label: 'Publicados', value: data?.projects_published || 0, icon: FileText, color: 'bg-green-500' },
    { label: 'Categorias', value: data?.categories_count || 0, icon: Grid, color: 'bg-purple-500' },
    { label: 'Mensajes sin leer', value: data?.messages_unread || 0, icon: Mail, color: 'bg-orange-500' },
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-display font-medium text-neutral-900">Dashboard</h1>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-lg shadow-sm">
            <div className="flex items-center gap-4">
              <div className={stat.color + ' p-3 rounded-lg'}>
                <stat.icon size={24} className="text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-neutral-900">{stat.value}</p>
                <p className="text-sm text-neutral-500">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Proyectos recientes</h2>
            <Link to="/admin/projects" className="text-sm text-blue-600 hover:text-blue-800">
              Ver todos
            </Link>
          </div>
          {data?.recent_projects?.length > 0 ? (
            <div className="space-y-3">
              {data.recent_projects.map((project) => (
                <div key={project.id} className="flex items-center justify-between py-2 border-b border-neutral-100">
                  <span className="font-medium">{project.title}</span>
                  <span className={project.is_published ? 'text-green-600 text-sm' : 'text-orange-600 text-sm'}>
                    {project.is_published ? 'Publicado' : 'Borrador'}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No hay proyectos</p>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-medium">Mensajes recientes</h2>
            <Link to="/admin/messages" className="text-sm text-blue-600 hover:text-blue-800">
              Ver todos
            </Link>
          </div>
          {data?.recent_messages?.length > 0 ? (
            <div className="space-y-3">
              {data.recent_messages.map((message) => (
                <div key={message.id} className="flex items-center justify-between py-2 border-b border-neutral-100">
                  <div>
                    <span className="font-medium">{message.name}</span>
                    <p className="text-sm text-neutral-500 truncate">{message.subject || message.message.substring(0, 30)}</p>
                  </div>
                  {!message.is_read && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="text-neutral-500">No hay mensajes</p>
          )}
        </div>
      </div>
    </div>
  );
}