"use client"

import { useState, useEffect } from "react"
import { dummyConversations } from "@/data/dummy-data"

export default function MessagesPage() {
  const [conversations, setConversations] = useState(dummyConversations)
  const [selectedConversation, setSelectedConversation] = useState<(typeof dummyConversations)[0] | null>(null)
  const [newMessage, setNewMessage] = useState("")

  useEffect(() => {
    if (conversations.length > 0 && !selectedConversation) {
      setSelectedConversation(conversations[0])
    }
  }, [conversations, selectedConversation])

  const handleSendMessage = () => {
    if (newMessage.trim() && selectedConversation) {
      const updatedConversations = conversations.map((conv) => {
        if (conv.id === selectedConversation.id) {
          const updatedMessages = [
            ...conv.messages,
            {
              id: conv.messages.length + 1,
              sender: "applier",
              name: "You",
              message: newMessage,
              time: new Date().toLocaleString(),
            },
          ]
          return {
            ...conv,
            messages: updatedMessages,
            lastMessage: newMessage,
            lastMessageTime: new Date().toLocaleString(),
          }
        }
        return conv
      })
      setConversations(updatedConversations)

      if (typeof window !== "undefined") {
        window.employShiftConversations = updatedConversations
      }

      const updated = updatedConversations.find((c) => c.id === selectedConversation.id)
      if (updated) setSelectedConversation(updated)
      setNewMessage("")
    }
  }

  useEffect(() => {
    const handleStorageChange = () => {
      if (typeof window !== "undefined" && window.employShiftConversations) {
        setConversations(window.employShiftConversations)
      }
    }
    window.addEventListener("storage", handleStorageChange)
    return () => window.removeEventListener("storage", handleStorageChange)
  }, [])

  return (
    <div className="p-6 h-screen flex flex-col bg-[#F7F7F7] gap-4">
      <h1 className="text-3xl font-bold text-[#1A1A1A]">Messages</h1>

      <div className="grid lg:grid-cols-4 gap-6 flex-1 min-h-0 overflow-hidden">
        {/* Left - Conversation List */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-200">
            <input
              type="text"
              placeholder="Search conversations..."
              className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
            />
          </div>
          <div className="flex-1 overflow-y-auto hide-scrollbar">
            {conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setSelectedConversation(conv)}
                className={`w-full text-left p-4 border-b border-gray-200 hover:bg-gray-50 transition-smooth ${
                  selectedConversation?.id === conv.id
                    ? "bg-gradient-to-r from-[#FF0FB7]/10 to-[#7A1FFF]/10 border-l-4 border-l-[#FF0FB7]"
                    : ""
                }`}
              >
                <h3 className="font-bold text-[#1A1A1A] text-sm">{conv.companyName}</h3>
                <p className="text-xs text-[#A1A1A1] truncate mt-1">{conv.lastMessage}</p>
                <p className="text-xs text-gray-500 mt-0.5">{conv.lastMessageTime}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right - Chat */}
        <div className="lg:col-span-3 bg-white rounded-lg shadow-md border border-gray-200 flex flex-col overflow-hidden">
          {selectedConversation ? (
            <>
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-xl font-bold text-[#1A1A1A]">{selectedConversation.companyName}</h2>
                <p className="text-xs text-[#A1A1A1]">
                  for {selectedConversation.companyName} - {selectedConversation.jobId}
                </p>
              </div>

              <div className="flex-1 overflow-y-auto hide-scrollbar p-4 space-y-4">
                {selectedConversation.messages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.sender === "applier" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-xs px-4 py-2 rounded-lg ${
                        msg.sender === "applier"
                          ? "bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white"
                          : "bg-gray-200 text-[#1A1A1A]"
                      }`}
                    >
                      <p className="text-xs font-bold mb-1">{msg.name}</p>
                      <p className="text-sm">{msg.message}</p>
                      <p className="text-xs opacity-75 mt-1">{msg.time}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 border-t border-gray-200 flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-[#FF0FB7] focus:outline-none text-[#1A1A1A] placeholder-[#A1A1A1]"
                />
                <button
                  onClick={handleSendMessage}
                  className="px-6 py-2 bg-gradient-to-r from-[#FF0FB7] to-[#7A1FFF] text-white font-bold rounded-lg hover:shadow-lg"
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="flex items-center justify-center h-full text-[#A1A1A1]">
              Select a conversation to start messaging
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
