import { useEffect, useRef } from 'react';
import { MessageBubble, Message } from './MessageBubble';

interface MessageListProps {
  messages: Message[];
}

export function MessageList({ messages }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // 🔧 Scroll seguro
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'end'
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  return (
    <div className="flex-1 overflow-y-auto bg-gray-50 p-4">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-400">
          <p>No hay mensajes aún. ¡Sé el primero en escribir!</p>
        </div>
      ) : (
        <>
          {messages.map((message) => (
            <MessageBubble
              key={message.id || Math.random()} // 🔥 fallback por seguridad
              message={message}
            />
          ))}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
}