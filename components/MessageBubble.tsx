import React from "react";
type MessageType = {
  _id: string;
  sender: string;
  receiver: string;
  message: string;
  status?: string;
  timestamp?: string;
};

export default function MessageBubble({
  message,
  currentUserWaId,
}: {
  message: MessageType;
  currentUserWaId: string;
}) {
  const isSender = message.sender === currentUserWaId;

  const getStatusIcon = () => {
    if (!isSender) return null;
    if (message.status === "read") return " ✓✓"; // double blue ticks
    if (message.status === "sent") return " ○"; // hollow circle
    return null;
  };

  return (
    <div className={`flex ${isSender ? "justify-end" : "justify-start"} mb-2`}>
      <div
        className={`max-w-xs px-4 py-2 rounded-lg shadow-sm ${
          isSender
            ? "bg-green-200 text-gray-900 rounded-br-none"
            : "bg-white text-gray-900 rounded-bl-none"
        }`}
      >
        <p className="text-sm break-words">{message.message}</p>
        <div className="flex items-center justify-end gap-1 text-xs text-gray-500 mt-1">
          {message.timestamp
            ? new Date(message.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""}
          {isSender && (
            <span className="ml-1">{getStatusIcon()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
