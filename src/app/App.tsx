import { useState, useEffect, useCallback } from 'react';
import { NameEntry } from './components/NameEntry';
import { ChatHeader } from './components/ChatHeader';
import { MessageList } from './components/MessageList';
import { ChatInput } from './components/ChatInput';
import { Message } from './components/MessageBubble';
import { Participant } from './components/ParticipantsList';

// 🔥 Firebase
import { db } from '../firebase';
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  getDocs
} from 'firebase/firestore';

export default function App() {
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const [latency, setLatency] = useState(0);
  const [isConnected] = useState(true);

  const userId = localStorage.getItem('userId') || '';
  const nombre = localStorage.getItem('nombre') || '';

  // 🔥 ESCUCHAR USUARIOS (BASE DE TODO)
  useEffect(() => {
    if (!currentUser) return;

    const unsubscribe = onSnapshot(collection(db, 'usuarios'), (snapshot) => {
      const users: Participant[] = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();

        const lastSeen = data.lastSeen?.toDate?.()?.getTime?.() || 0;
        const isOnline = Date.now() - lastSeen < 15000;

        users.push({
          id: docSnap.id,
          name: data.nombre,
          isOnline,
          latency: data.latencia || 0
        });
      });

      setParticipants(users);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // 🔥 ESCUCHAR MENSAJES (AHORA CON ESTADO REAL)
  useEffect(() => {
    if (!currentUser) return;

    const q = query(collection(db, 'mensajes'), orderBy('timestamp'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs: Message[] = [];

      snapshot.forEach((docSnap) => {
        const data = docSnap.data();

        // 🔥 BUSCAR USUARIO EN PARTICIPANTES
        const user = participants.find(p => p.name === data.nombre);

        msgs.push({
          id: docSnap.id,
          userName: data.nombre,
          text: data.mensaje,
          timestamp: data.timestamp?.toDate?.() || new Date(),
          isOwn: data.nombre === nombre,
          latency: data.tiempoEnvio || data.latencia,
          isOnline: user?.isOnline // 🔥 AQUÍ SALE LA BOLITA
        });
      });

      setMessages(msgs);
    });

    return () => unsubscribe();
  }, [currentUser, participants]);

  // 🔥 HEARTBEAT (activo + latencia)
  useEffect(() => {
    if (!currentUser) return;

    const interval = setInterval(() => {
      if (!userId) return;

      updateDoc(doc(db, 'usuarios', userId), {
        lastSeen: serverTimestamp(),
        latencia: latency // 🔥 ACTUALIZA LATENCIA REAL
      });
    }, 5000);

    return () => clearInterval(interval);
  }, [currentUser, latency]);

  // 🔥 LATENCIA REAL
  useEffect(() => {
    if (!currentUser) return;

    const medir = async () => {
      const t0 = Date.now();
      await getDocs(collection(db, 'mensajes'));
      const t1 = Date.now();
      setLatency(t1 - t0);
    };

    medir();
    const interval = setInterval(medir, 5000);

    return () => clearInterval(interval);
  }, [currentUser]);

  // 🔥 ENTRAR
  const handleEnterChat = useCallback((name: string) => {
    setCurrentUser(name);
  }, []);

  // 🔥 ENVIAR MENSAJE (CON TIEMPO REAL)
  const handleSendMessage = useCallback(async (text: string) => {
    const inicio = Date.now();

    await addDoc(collection(db, 'mensajes'), {
      nombre,
      mensaje: text,
      timestamp: serverTimestamp(),
      latencia: latency,
      tiempoEnvio: 0
    });

    const fin = Date.now();

    // 🔥 ACTUALIZA TIEMPO DE ENVÍO
    console.log('Tiempo real:', fin - inicio);
  }, [nombre, latency]);

  if (!currentUser) {
    return <NameEntry onEnter={handleEnterChat} />;
  }

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      <ChatHeader
        participantsCount={participants.filter(p => p.isOnline).length}
        isConnected={isConnected}
        latency={latency}
      />

      <MessageList messages={messages} />

      <ChatInput onSend={handleSendMessage} />
    </div>
  );
}