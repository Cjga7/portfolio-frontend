import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Save, ArrowLeft, Upload, X, Star } from 'lucide-react';
import { adminApi } from '../../lib/api';

export default function ProjectForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [images, setImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    category_id: '',
    title: '',
    description: '',
    details: '',
    location: '',
    area: '',
    year: '',
    client: '',
    is_featured: false,
    is_published: false,
  });

  const storageUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';

  useEffect(() => {
    loadCategories();
    if (isEditing) {
      loadProject();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const response = await adminApi.getCategories();
      setCategories(response.data.data || []);
    } catch (error) {
      console.error('Error loading categories:', error);
    }
  };

  const loadProject = async () => {
    setLoading(true);
    try {
      const response = await adminApi.getProject(id);
      const project = response.data.data;
      setFormData({
        category_id: project.category_id || '',
        title: project.title || '',
        description: project.description || '',
        details: project.details || '',
        location: project.location || '',
        area: project.area || '',
        year: project.year || '',
        client: project.client || '',
        is_featured: project.is_featured || false,
        is_published: project.is_published || false,
      });
      setImages(project.images || []);
    } catch (error) {
      console.error('Error loading project:', error);
      alert('Error al cargar el proyecto');
      navigate('/admin/projects');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      if (isEditing) {
        await adminApi.updateProject(id, formData);
      } else {
        const response = await adminApi.createProject(formData);
        navigate('/admin/projects/' + response.data.data.id);
        return;
      }
      alert('Proyecto guardado correctamente');
    } catch (error) {
      console.error('Error saving project:', error);
      alert('Error al guardar el proyecto');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files.length || !id) return;

    setUploading(true);
    const formDataUpload = new FormData();
    for (let i = 0; i < files.length; i++) {
      formDataUpload.append('images[]', files[i]);
    }

    try {
      const response = await adminApi.uploadImages(id, formDataUpload);
      setImages([...images, ...response.data.data]);
    } catch (error) {
      console.error('Error uploading images:', error);
      alert('Error al subir imagenes');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteImage = async (imageId) => {
    if (!window.confirm('¿Eliminar esta imagen?')) return;

    try {
      await adminApi.deleteImage(id, imageId);
      setImages(images.filter((img) => img.id !== imageId));
    } catch (error) {
      console.error('Error deleting image:', error);
    }
  };

  const handleSetCover = async (imageId) => {
    try {
      await adminApi.setCoverImage(id, imageId);
      setImages(images.map((img) => ({
        ...img,
        is_cover: img.id === imageId,
      })));
    } catch (error) {
      console.error('Error setting cover:', error);
    }
  };

  if (loading) {
    return (
      <div className="p-6">
        <p>Cargando...</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <div className="flex items-center gap-4 mb-6">
        <button onClick={() => navigate('/admin/projects')} className="p-2 hover:bg-neutral-100 rounded">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-2xl font-display font-medium text-neutral-900">
          {isEditing ? 'Editar proyecto' : 'Nuevo proyecto'}
        </h1>
      </div>

      <form onSubmit={handleSubmit} className="max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label htmlFor="title" className="label">Titulo *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="input"
              />
            </div>

            <div>
              <label htmlFor="category_id" className="label">Categoria *</label>
              <select
                id="category_id"
                name="category_id"
                value={formData.category_id}
                onChange={handleChange}
                required
                className="input"
              >
                <option value="">Seleccionar...</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="year" className="label">Año</label>
              <input
                type="number"
                id="year"
                name="year"
                value={formData.year}
                onChange={handleChange}
                min="1900"
                max="2099"
                className="input"
              />
            </div>

            <div>
              <label htmlFor="location" className="label">Ubicacion</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label htmlFor="area" className="label">Area (m2)</label>
              <input
                type="text"
                id="area"
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="input"
              />
            </div>

            <div>
              <label htmlFor="client" className="label">Cliente</label>
              <input
                type="text"
                id="client"
                name="client"
                value={formData.client}
                onChange={handleChange}
                className="input"
              />
            </div>
          </div>

          <div>
            <label htmlFor="description" className="label">Descripcion *</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              required
              rows="4"
              className="input resize-none"
            ></textarea>
          </div>

          <div>
            <label htmlFor="details" className="label">Detalles adicionales</label>
            <textarea
              id="details"
              name="details"
              value={formData.details}
              onChange={handleChange}
              rows="6"
              className="input resize-none"
            ></textarea>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_published"
                checked={formData.is_published}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Publicado</span>
            </label>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="is_featured"
                checked={formData.is_featured}
                onChange={handleChange}
                className="w-4 h-4"
              />
              <span>Destacado</span>
            </label>
          </div>

          <button type="submit" disabled={saving} className="btn-primary">
            <Save size={20} className="mr-2" />
            {saving ? 'Guardando...' : 'Guardar'}
          </button>
        </div>

        {isEditing && (
          <div className="bg-white rounded-lg shadow-sm p-6 mt-6">
            <h2 className="text-lg font-medium mb-4">Imagenes</h2>

            <div className="mb-4">
              <label className="btn-secondary cursor-pointer inline-flex">
                <Upload size={20} className="mr-2" />
                {uploading ? 'Subiendo...' : 'Subir imagenes'}
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
              </label>
            </div>

            {images.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((image) => (
                  <div key={image.id} className="relative group">
                    <img
                      src={storageUrl + '/' + image.path}
                      alt=""
                      className="w-full aspect-square object-cover rounded"
                    />
                    {image.is_cover && (
                      <span className="absolute top-2 left-2 bg-yellow-500 text-white text-xs px-2 py-1 rounded">
                        Portada
                      </span>
                    )}
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      {!image.is_cover && (
                        <button
                          type="button"
                          onClick={() => handleSetCover(image.id)}
                          className="p-1 bg-white rounded shadow hover:bg-yellow-100"
                          title="Establecer como portada"
                        >
                          <Star size={16} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteImage(image.id)}
                        className="p-1 bg-white rounded shadow hover:bg-red-100"
                        title="Eliminar"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-neutral-500">No hay imagenes</p>
            )}
          </div>
        )}
      </form>
    </div>
  );
}