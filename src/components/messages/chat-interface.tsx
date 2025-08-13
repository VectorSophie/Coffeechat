'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Search, Send, Smile } from "lucide-react";

const conversations = [
    { id: 1, name: 'Jane Doe', lastMessage: 'Sure, I can send over the details.', avatar: 'https://placehold.co/100x100.png', aiHint: 'portrait photography' },
    { id: 2, name: 'John Smith', lastMessage: 'That sounds great! Let\'s connect next week.', avatar: 'https://placehold.co/100x100.png', aiHint: 'professional headshot' },
    { id: 3, name: 'Alex Ray', lastMessage: 'Can you review this code?', avatar: 'https://placehold.co/100x100.png', aiHint: 'developer portrait' },
];

const messages = [
    { id: 1, sender: 'Jane Doe', text: 'Hey there! I saw your message about my piece "Chromatic Aberration". Thanks for your interest!', isOwn: false },
    { id: 2, sender: 'You', text: 'Hi Jane! It\'s an amazing piece. I was wondering if it\'s still available?', isOwn: true },
    { id: 3, sender: 'Jane Doe', text: 'It is! I\'m so glad you like it. I can provide more details about shipping and payment if you\'d like.', isOwn: false },
    { id: 4, sender: 'You', text: 'That would be perfect, thank you!', isOwn: true },
    { id: 5, sender: 'Jane Doe', text: 'Sure, I can send over the details.', isOwn: false },
];


export function ChatInterface() {
    return (
        <div className="h-[calc(100vh-4rem)] flex">
            <aside className="w-1/4 min-w-[280px] max-w-[350px] bg-card border-r flex flex-col">
                <div className="p-4 border-b">
                    <h2 className="text-2xl font-bold font-headline">Messages</h2>
                     <div className="relative mt-2">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Search messages..." className="pl-8" />
                    </div>
                </div>
                <ScrollArea className="flex-1">
                    {conversations.map(convo => (
                        <div key={convo.id} className="flex items-center gap-3 p-3 cursor-pointer hover:bg-muted/50 border-b">
                            <Avatar>
                                <AvatarImage src={convo.avatar} alt={convo.name} data-ai-hint={convo.aiHint} />
                                <AvatarFallback>{convo.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1 truncate">
                                <p className="font-semibold">{convo.name}</p>
                                <p className="text-sm text-muted-foreground truncate">{convo.lastMessage}</p>
                            </div>
                        </div>
                    ))}
                </ScrollArea>
            </aside>
            <main className="flex-1 flex flex-col">
                <header className="p-4 border-b flex items-center gap-3">
                     <Avatar>
                        <AvatarImage src={conversations[0].avatar} alt={conversations[0].name} data-ai-hint={conversations[0].aiHint} />
                        <AvatarFallback>{conversations[0].name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-lg font-semibold">{conversations[0].name}</h3>
                </header>
                <ScrollArea className="flex-1 p-6 bg-muted/20">
                    <div className="space-y-4">
                        {messages.map(msg => (
                             <div key={msg.id} className={cn("flex items-end gap-2", msg.isOwn ? "justify-end" : "justify-start")}>
                                {!msg.isOwn && (
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage src={conversations[0].avatar} alt={conversations[0].name} data-ai-hint={conversations[0].aiHint} />
                                        <AvatarFallback>{conversations[0].name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                )}
                                 <div className={cn("max-w-xs md:max-w-md lg:max-w-lg p-3 rounded-xl", msg.isOwn ? "bg-primary text-primary-foreground" : "bg-card")}>
                                    <p className="text-sm">{msg.text}</p>
                                 </div>
                             </div>
                        ))}
                    </div>
                </ScrollArea>
                <footer className="p-4 border-t bg-background">
                     <div className="relative">
                        <Input placeholder="Type a message..." className="pr-24" />
                        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center">
                            <Button variant="ghost" size="icon" className="text-muted-foreground">
                                <Smile />
                            </Button>
                            <Button variant="ghost" size="icon">
                                <Send />
                            </Button>
                        </div>
                    </div>
                </footer>
            </main>
        </div>
    )
}
