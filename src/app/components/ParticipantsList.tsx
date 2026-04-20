import { User } from 'lucide-react';

export interface Participant {
  id: string;
  name: string;
  isOnline: boolean;
  latency: number;
}

interface ParticipantsListProps {
  participants: Participant[];
  currentUserId: string;
}

export function ParticipantsList({ participants, currentUserId }: ParticipantsListProps) {

  // 🔧 Evitar errores si viene undefined
  const safeParticipants = participants || [];

  return (
    <div className="bg-white border-t border-gray-200 p-4">
      <h3 className="text-sm mb-3 text-gray-600">Participantes activos</h3>

      <div className="space-y-2">
        {safeParticipants.length === 0 ? (
          <p className="text-xs text-gray-400">No hay usuarios conectados</p>
        ) : (
          safeParticipants.map((participant) => (
            <div
              key={participant.id || Math.random()} // 🔥 fallback
              className="flex items-center justify-between p-2 rounded-lg bg-gray-50"
            >
              <div className="flex items-center gap-2">
                
                <div className="relative">
                  <User className="w-5 h-5 text-gray-600" />

                  {/* 🔥 Indicador online/offline */}
                  <div
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                      participant.isOnline ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                </div>

                <span className="text-sm">
                  {participant.name || 'Usuario'}

                  {/* 🔥 Marcar usuario actual */}
                  {participant.id === currentUserId && ' (Tú)'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {/* 🔥 Evitar undefined */}
                <span className="text-xs text-gray-500">
                  {participant.latency ?? 0}ms
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}