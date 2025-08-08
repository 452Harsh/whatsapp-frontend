"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState, useRef } from "react";
import { useAuth } from "@/context/AuthContext";
import api from "@/lib/api";
import socket from "@/lib/socket";
import Sidebar from "@/components/Sidebar";
import MessageBubble from "@/components/MessageBubble";
import ChatNavbar from "@/components/ChatNavbar";

interface Message {
  _id: string;
  sender: string;
  receiver: string;
  message: string;
  status: string;
  createdAt: string;
}



export default function ChatPage() {
  const params = useParams();
  const wa_id = params.id as string;
  const { user } = useAuth();
  const router = useRouter();

  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [messageNotFound, setMessageNotFound] = useState(false);
  const [loading, setLoading] = useState(true);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  // Redirect if logged out
  useEffect(() => {
    if (user === null) {
      router.push("/auth/login");
    }
  }, [user, router]);

  // Fetch messages
  useEffect(() => {
    if (!user || !wa_id) return;

    setLoading(true);
    setMessageNotFound(false);

    api
      .get(`/messages/${wa_id}`)
      .then((res) => {
        if (Array.isArray(res.data)) {
          setMessages(res.data);
          if (res.data.length === 0) setMessageNotFound(true);
        } else {
          setMessages([]);
          setMessageNotFound(true);
        }
      })
      .catch(() => {
        setMessages([]);
        setMessageNotFound(true);
      })
      .finally(() => setLoading(false));
  }, [wa_id, user]);

  // Socket handling
  useEffect(() => {
    if (!user) return;

    socket.connect();
    socket.emit("register", user.wa_id);

    socket.on("newMessage", (msg) => {
      if (
        msg.sender === wa_id ||
        (msg.receiver === wa_id && msg.sender === user.wa_id)
      ) {
        setMessages((prev) => {
          if (prev.some((m) => m._id === msg._id)) return prev;
          return [...prev, msg];
        });
        setMessageNotFound(false);
      }
    });

    socket.on("messageStatusUpdated", ({ messageId, status }) => {
      setMessages((prev) =>
        prev.map((msg) => (msg._id === messageId ? { ...msg, status } : msg))
      );
    });

    return () => {
      socket.disconnect();
    };
  }, [user, wa_id]);

  // Send message
  const handleSend = async () => {
    if (!newMessage.trim()) return;

    try {
      const res = await api.post("/messages/send", {
        receiverWaId: wa_id,
        message: newMessage,
      });
      setNewMessage("");
      setMessages((prev) => {
        if (prev.some((m) => m._id === res.data._id)) return prev;
        return [...prev, res.data];
      });
      setMessageNotFound(false);
    } catch {
      alert("Failed to send message");
    }
  };

  // Auto-mark as read
  useEffect(() => {
    if (!user) return;

    const unread = messages.filter(
      (m) => m.receiver === user.wa_id && m.status !== "read"
    );
    unread.forEach((m) => {
      api.patch("/messages/status", { messageId: m._id, status: "read" });
    });
  }, [messages, user]);

  // Scroll to bottom on new messages
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
  <div className="flex h-screen bg-gray-50 shadow-md">
    {/* Sidebar - hidden on small screens */}
    <div className="hidden md:block w-[320px] flex-shrink-0">
      <Sidebar />
    </div>

    {/* Chat Section - takes full width on mobile */}
    <div className="flex-1 flex flex-col border-l border-black">
      {/* Top Navbar */}
      <ChatNavbar />

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {loading ? (
          <div className="text-center text-gray-500 mt-10">
            Loading messages...
          </div>
        ) : !user ? (
          <div className="text-center text-gray-500 mt-10">Loading...</div>
        ) : messageNotFound ? (
          <div className="text-gray-500 text-center mt-10">
            No messages yet. Say hi 👋
          </div>
        ) : (
          messages.map((msg) => (
            <MessageBubble
              key={msg._id}
              message={msg}
              currentUserWaId={user.wa_id}
            />
          ))
        )}
        <div ref={chatEndRef}></div>
      </div>

      {/* Input Area */}
      {user && (
        <div className="flex p-4 border-t bg-white">
          <input
            type="text"
            className="flex-1 border px-4 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-green-300"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
          />
          <button
            onClick={handleSend}
            className="ml-2 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-md transition duration-200"
          >
            Send
          </button>
        </div>
      )}
    </div>
  </div>
);

}
