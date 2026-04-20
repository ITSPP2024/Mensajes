import { Users, Wifi } from 'lucide-react';

interface ChatHeaderProps {
  participantsCount: number;
  isConnected: boolean;
  latency: number;
}

export function ChatHeader({ participantsCount, isConnected, latency }: ChatHeaderProps) {
  return (
    <div className="bg-green-600 text-white p-4 flex justify-between">
      <div className="flex items-center gap-3">
        <Users />
        <div>
          <h1>Chat Grupal</h1>
          <p>{participantsCount} participantes</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Wifi />
        <span>{latency}ms</span>
        <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-300' : 'bg-red-400'}`} />
      </div>
    </div>
  );
}