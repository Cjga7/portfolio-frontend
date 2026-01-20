import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Eye, EyeOff, Star } from 'lucide-react';
import { adminApi } from '../../lib/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const response = await adminApi.getProjects();
      setProjects(response.data.data || []);
    } catch (error) {
      console.error('Error loading projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Estás seguro de eliminar este proyecto?')) return;

    try {
      await adminApi.deleteProject(id);
      setProjects(projects.filter((p) => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
      alert('Error al eliminar el proyecto');
    }
  };

  const togglePublish = async (project) => {
    try {
      await adminApi.updateProject(project.id, { is_published: !project.is_published });
      setProjects(projects.map((p) => 
        p.id === project.id ? { ...p, is_published: !p.is_published } : p
      ));
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const toggleFeatured = async (project) => {
    try {
      await adminApi.updateProject(project.id, { is_featured: !project.is_featured });
      setProjects(projects.map((p) => 
        p.id === project.id ? { ...p, is_featured: !p.is_featured } : p
      ));
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-display font-medium text-neutral-900">Proyectos</h1>
        <Link to="/admin/projects/new" className="btn-primary">
          <Plus size={20} className="mr-2" />
          Nuevo proyecto
        </Link>
      </div>

      {loading ? (
        <p>Cargando...</p>
      ) : projects.length > 0 ? (
        <div className="bg-white rounded-lg shadow-sm overflow-hidden">
          <table className="w-full">
            <thead className="bg-neutral-50 border-b">
              <tr>
                <th className="text-left p-4 font-medium text-neutral-600">Titulo</th>
                <th className="text-left p-4 font-medium text-neutral-600">Categoria</th>
                <th className="text-center p-4 font-medium text-neutral-600">Estado</th>
                <th className="text-center p-4 font-medium text-neutral-600">Destacado</th>
                <th className="text-right p-4 font-medium text-neutral-600">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id} className="border-b hover:bg-neutral-50">
                  <td className="p-4">
                    <span className="font-medium">{project.title}</span>
                  </td>
                  <td className="p-4 text-neutral-600">
                    {project.category?.name || '-'}
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => togglePublish(project)}
                      className={project.is_published ? 'text-green-600' : 'text-neutral-400'}
                      title={project.is_published ? 'Publicado' : 'Borrador'}
                    >
                      {project.is_published ? <Eye size={20} /> : <EyeOff size={20} />}
                    </button>
                  </td>
                  <td className="p-4 text-center">
                    <button
                      onClick={() => toggleFeatured(project)}
                      className={project.is_featured ? 'text-yellow-500' : 'text-neutral-400'}
                      title={project.is_featured ? 'Destacado' : 'No destacado'}
                    >
                      <Star size={20} fill={project.is_featured ? 'currentColor' : 'none'} />
                    </button>
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        to={'/admin/projects/' + project.id}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                      >
                        <Edit size={18} />
                      </Link>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm p-12 text-center">
          <p className="text-neutral-500 mb-4">No hay proyectos aun</p>
          <Link to="/admin/projects/new" className="btn-primary inline-flex">
            <Plus size={20} className="mr-2" />
            Crear primer proyecto
          </Link>
        </div>
      )}
    </div>
  );
}