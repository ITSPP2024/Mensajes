import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';

import { db } from '../../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface NameEntryProps {
  onEnter: (name: string) => void;
}

// 🔹 Generador de ID único simple
const generarId = () => Math.random().toString(36).substring(2, 10);

export function NameEntry({ onEnter }: NameEntryProps) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return;

    setLoading(true);

    const userId = generarId();

    try {
      // 🔥 Guardar usuario en Firestore
      await setDoc(doc(db, 'usuarios', userId), {
        nombre: name.trim(),
        estado: 'activo',
        lastSeen: serverTimestamp(),
        latencia: 0
      });

      // 💾 Guardar en localStorage
      localStorage.setItem('userId', userId);
      localStorage.setItem('nombre', name.trim());

      // 👉 Continuar al chat
      onEnter(name.trim());

    } catch (error) {
      console.error('Error al registrar usuario:', error);
      alert('Error al entrar al chat');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        
        <div className="flex flex-col items-center mb-6">
          <div className="bg-green-500 rounded-full p-4 mb-4">
            <MessageCircle className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-3xl mb-2">Chat Grupal</h1>

          <p className="text-gray-500 text-center">
            Ingresa tu nombre para unirte a la conversación
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          <Input
            type="text"
            placeholder="Tu nombre..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="text-lg p-6"
            maxLength={20}
            autoFocus
            disabled={loading}
          />

          <Button
            type="submit"
            className="w-full py-6 text-lg bg-green-500 hover:bg-green-600"
            disabled={!name.trim() || loading}
          >
            {loading ? 'Entrando...' : 'Entrar al Chat'}
          </Button>

        </form>
      </div>
    </div>
  );
}