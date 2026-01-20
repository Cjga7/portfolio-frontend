import { useEffect, useState } from 'react';
import { Save, Upload } from 'lucide-react';
import { adminApi } from '../../lib/api';

export default function AboutAdmin() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    bio: '',
    bio_short: '',
    email: '',
    phone: '',
    location: '',
    instagram: '',
    linkedin: '',
    pinterest: '',
    behance: '',
  });

  const [photoUrl, setPhotoUrl] = useState(null);
  const storageUrl = import.meta.env.VITE_STORAGE_URL || 'http://localhost:8000/storage';

  useEffect(() => {
    loadAbout();
  }, []);

  const loadAbout = async () => {
    try {
      const response = await adminApi.getAbout();
      const about = response.data.data;
      if (about) {
        setFormData({
          name: about.name || '',
          title: about.title || '',
          bio: about.bio || '',
          bio_short: about.bio_short || '',
          email: about.email || '',
          phone: about.phone || '',
          location: about.location || '',
          instagram: about.instagram || '',
          linkedin: about.linkedin || '',
          pinterest: about.pinterest || '',
          behance: about.behance || '',
        });
        if (about.photo) {
          setPhotoUrl(storageUrl + '/' + about.photo);
        }
      }
    } catch (error) {
      console.error('Error loading about:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await adminApi.updateAbout(formData);
      alert('Informacion guardada correctamente');
    } catch (error) {
      console.error('Error saving about:', error);
      alert('Error al guardar');
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    const formDataUpload = new FormData();
    formDataUpload.append('photo', file);

    try {
      const response = await adminApi.uploadPhoto(formDataUpload);
      const about = response.data.data;
      if (about.photo) {
        setPhotoUrl(storageUrl + '/' + about.photo);
      }
    } catch (error) {
      console.error('Error uploading photo:', error);
      alert('Error al subir la foto');
    } finally {
      setUploading(false);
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
      <h1 className="text-2xl font-display font-medium text-neutral-900 mb-6">Sobre mi</h1>

      <form onSubmit={handleSubmit} className="max-w-4xl">
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-lg font-medium mb-4">Foto de perfil</h2>
          <div className="flex items-center gap-6">
            {photoUrl ? (
              <img src={photoUrl} alt="Perfil" className="w-32 h-32 object-cover rounded-full" />
            ) : (
              <div className="w-32 h-32 bg-neutral-200 rounded-full flex items-center justify-center text-neutral-400">
                Sin foto
              </div>
            )}
            <label className="btn-secondary cursor-pointer">
              <Upload size={20} className="mr-2" />
              {uploading ? 'Subiendo...' : 'Cambiar foto'}
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={uploading}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
          <h2 className="text-lg font-medium">Informacion personal</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="label">Nombre *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="input"
              />
            </div>
            <div>
              <label htmlFor="title" className="label">Titulo profesional</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="input"
                placeholder="Ej: Arquitecta"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bio_short" className="label">Bio corta (para el home)</label>
            <textarea
              id="bio_short"
              name="bio_short"
              value={formData.bio_short}
              onChange={handleChange}
              rows="2"
              className="input resize-none"
            ></textarea>
          </div>

          <div>
            <label htmlFor="bio" className="label">Biografia completa *</label>
            <textarea
              id="bio"
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              required
              rows="6"
              className="input resize-none"
            ></textarea>
          </div>

          <h2 className="text-lg font-medium pt-4">Contacto</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label htmlFor="email" className="label">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label htmlFor="phone" className="label">Telefono</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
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
          </div>

          <h2 className="text-lg font-medium pt-4">Redes sociales</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="instagram" className="label">Instagram URL</label>
              <input
                type="url"
                id="instagram"
                name="instagram"
                value={formData.instagram}
                onChange={handleChange}
                className="input"
                placeholder="https://instagram.com/usuario"
              />
            </div>
            <div>
              <label htmlFor="linkedin" className="label">LinkedIn URL</label>
              <input
                type="url"
                id="linkedin"
                name="linkedin"
                value={formData.linkedin}
                onChange={handleChange}
                className="input"
                placeholder="https://linkedin.com/in/usuario"
              />
            </div>
            <div>
              <label htmlFor="pinterest" className="label">Pinterest URL</label>
              <input
                type="url"
                id="pinterest"
                name="pinterest"
                value={formData.pinterest}
                onChange={handleChange}
                className="input"
              />
            </div>
            <div>
              <label htmlFor="behance" className="label">Behance URL</label>
              <input
                type="url"
                id="behance"
                name="behance"
                value={formData.behance}
                onChange={handleChange}
                className="input"
              />
            </div>
          </div>

          <button type="submit" disabled={saving} className="btn-primary">
            <Save size={20} className="mr-2" />
            {saving ? 'Guardando...' : 'Guardar cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}