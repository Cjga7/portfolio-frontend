import { useEffect, useState } from 'react';
import { Trash2, Mail, MailOpen } from 'lucide-react';
import { adminApi } from '../../lib/api';

export default function Messages() {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMessage, setSelectedMessage] = useState(null);

  useEffect(() => {
    loadMessages();
  }, []);

  const loadMessages = async () => {
    try {
      const response = await adminApi.getMessages();
      setMessages(response.data.data?.data || []);
    } catch (error) {
      console.error('Error loading messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = async (message) => {
    setSelectedMessage(message);
    if (!message.is_read) {
      try {
        await adminApi.getMessage(message.id);
        setMessages(messages.map((m) =>
          m.id === message.id ? { ...m, is_read: true } : m
        ));
      } catch (error) {
        console.error('Error marking as read:', error);
      }
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este mensaje?')) return;

    try {
      await adminApi.deleteMessage(id);
      setMessages(messages.filter((m) => m.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (error) {
      console.error('Error deleting message:', error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-display font-medium text-neutral-900 mb-6">Mensajes</h1>

      {loading ? (
        <p>Cargando...</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 bg-white rounded-lg shadow-sm overflow-hidden">
            {messages.length > 0 ? (
              <div className="divide-y">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    onClick={() => handleSelect(message)}
                    className={'p-4 cursor-pointer hover:bg-neutral-50 ' + (selectedMessage?.id === message.id ? 'bg-blue-50' : '') + (!message.is_read ? ' font-medium' : '')}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="flex items-center gap-2">
                        {message.is_read ? (
                          <MailOpen size={16} className="text-neutral-400" />
                        ) : (
                          <Mail size={16} className="text-blue-500" />
                        )}
                        {message.name}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(message.id);
                        }}
                        className="p-1 text-red-500 hover:bg-red-50 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <p className="text-sm text-neutral-500 truncate">
                      {message.subject || message.message.substring(0, 50)}
                    </p>
                    <p className="text-xs text-neutral-400 mt-1">
                      {formatDate(message.created_at)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-8 text-center text-neutral-500">
                No hay mensajes
              </div>
            )}
          </div>

          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            {selectedMessage ? (
              <div>
                <div className="border-b pb-4 mb-4">
                  <h2 className="text-xl font-medium">{selectedMessage.name}</h2>
                  <p className="text-neutral-600">{selectedMessage.email}</p>
                  {selectedMessage.phone && (
                    <p className="text-neutral-600">{selectedMessage.phone}</p>
                  )}
                  <p className="text-sm text-neutral-400 mt-2">
                    {formatDate(selectedMessage.created_at)}
                  </p>
                </div>
                {selectedMessage.subject && (
                  <h3 className="font-medium mb-2">{selectedMessage.subject}</h3>
                )}
                <p className="text-neutral-700 whitespace-pre-line">
                  {selectedMessage.message}
                </p>
                <div className="mt-6">
                  <a href={'mailto:' + selectedMessage.email} className="btn-primary inline-flex">
                    Responder por email
                  </a>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-neutral-500">
                Selecciona un mensaje para ver los detalles
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}