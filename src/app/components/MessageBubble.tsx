export interface Message {
  id: string;
  userName: string;
  text: string;
  timestamp: Date;
  isOwn: boolean;
  latency?: number;
  isOnline?: boolean; // 🔥 IMPORTANTE
}

export function MessageBubble({ message }: { message: Message }) {

  // 🔧 Formato seguro de hora
  const formatTime = (date: Date) => {
    if (!date) return '';
    return date.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className={`mb-2 ${message.isOwn ? 'text-right' : 'text-left'}`}>
      
      {/* Nombre + estado */}
      <div className="text-xs text-gray-500 flex items-center gap-2 justify-start">
        
        <span>{message.userName}</span>

        {/* 🔥 BOLITA ONLINE/OFFLINE */}
        {message.isOnline !== undefined && (
          <div
            className={`w-2.5 h-2.5 rounded-full ${
              message.isOnline ? 'bg-green-500' : 'bg-red-500'
            }`}
          />
        )}
      </div>

      {/* Burbuja */}
      <div
        className={`inline-block p-2 rounded ${
          message.isOwn
            ? 'bg-green-500 text-white'
            : 'bg-white border'
        }`}
      >
        {/* Texto */}
        <div>{message.text}</div>

        {/* Hora + latencia */}
        <div className="text-xs flex gap-2 justify-end">
          <span>{formatTime(message.timestamp)}</span>

          {message.latency !== undefined && (
            <span>({message.latency}ms)</span>
          )}
        </div>
      </div>
    </div>
  );
}