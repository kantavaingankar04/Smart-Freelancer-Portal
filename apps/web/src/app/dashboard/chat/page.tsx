"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Phone, Video, MoreVertical } from "lucide-react";
import { cn } from "@/lib/utils";

const conversations = [
    {
        id: "1",
        name: "Acme Corp",
        avatar: "https://ui-avatars.com/api/?name=Acme+Corp&background=random",
        lastMessage: "Can we review the latest designs?",
        time: "10:30 AM",
        unread: 2,
    },
    {
        id: "2",
        name: "Startup Inc",
        avatar: "https://ui-avatars.com/api/?name=Startup+Inc&background=random",
        lastMessage: "Payment sent! Thanks.",
        time: "Yesterday",
        unread: 0,
    },
    {
        id: "3",
        name: "Local Biz",
        avatar: "https://ui-avatars.com/api/?name=Local+Biz&background=random",
        lastMessage: "Contract signed.",
        time: "Mon",
        unread: 0,
    },
];

const messages = [
    { id: 1, sender: "them", content: "Hi! How is the redesign coming along?", time: "10:00 AM" },
    { id: 2, sender: "me", content: "Going great! I'll have a preview for you by EOD.", time: "10:05 AM" },
    { id: 3, sender: "them", content: "Awesome, looking forward to it.", time: "10:06 AM" },
    { id: 4, sender: "them", content: "Can we review the latest designs?", time: "10:30 AM" },
];

export default function ChatPage() {
    const [selectedConversation, setSelectedConversation] = useState(conversations[0]);
    const [newMessage, setNewMessage] = useState("");

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        // Add message logic here
        setNewMessage("");
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] rounded-md border text-sm overflow-hidden">
            {/* Sidebar - Conversation List */}
            <div className="w-1/3 border-r bg-gray-50/40 dark:bg-gray-800/40 flex flex-col">
                <div className="p-4 border-b font-medium">Messages</div>
                <ScrollArea className="flex-1">
                    <div className="flex flex-col gap-2 p-2">
                        {conversations.map((conv) => (
                            <button
                                key={conv.id}
                                onClick={() => setSelectedConversation(conv)}
                                className={cn(
                                    "flex items-start gap-3 rounded-lg p-3 text-left transition-all hover:bg-accent",
                                    selectedConversation.id === conv.id ? "bg-accent" : ""
                                )}
                            >
                                <Avatar>
                                    <AvatarImage src={conv.avatar} />
                                    <AvatarFallback>{conv.name.substring(0, 2)}</AvatarFallback>
                                </Avatar>
                                <div className="flex-1 overflow-hidden">
                                    <div className="flex items-center justify-between">
                                        <span className="font-medium">{conv.name}</span>
                                        <span className="text-xs text-muted-foreground">{conv.time}</span>
                                    </div>
                                    <p className="line-clamp-1 text-xs text-muted-foreground">
                                        {conv.lastMessage}
                                    </p>
                                </div>
                                {conv.unread > 0 && (
                                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                                        {conv.unread}
                                    </span>
                                )}
                            </button>
                        ))}
                    </div>
                </ScrollArea>
            </div>

            {/* Main Chat Area */}
            <div className="flex flex-1 flex-col">
                <div className="flex items-center justify-between border-b p-4 h-14">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            <AvatarImage src={selectedConversation.avatar} />
                            <AvatarFallback>{selectedConversation.name.substring(0, 2)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{selectedConversation.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon"><Phone className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><Video className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                    </div>
                </div>

                <ScrollArea className="flex-1 p-4">
                    <div className="space-y-4">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={cn(
                                    "flex w-max max-w-[75%] flex-col gap-2 px-3 py-2 text-sm rounded-lg",
                                    msg.sender === "me"
                                        ? "ml-auto bg-primary text-primary-foreground"
                                        : "bg-muted"
                                )}
                            >
                                {msg.content}
                                <span className={cn("text-[10px] self-end", msg.sender === 'me' ? 'text-primary-foreground/70' : 'text-muted-foreground')}>{msg.time}</span>
                            </div>
                        ))}
                    </div>
                </ScrollArea>

                <div className="p-4 border-t">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                        <Input
                            placeholder="Type your message..."
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            className="flex-1"
                        />
                        <Button type="submit" size="icon">
                            <Send className="h-4 w-4" />
                            <span className="sr-only">Send</span>
                        </Button>
                    </form>
                </div>
            </div>
        </div>
    );
}
