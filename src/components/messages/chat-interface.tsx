'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { Search, Send, Smile } from "lucide-react";

const conversations = [
    { id: 1, name: '제인 도', lastMessage: '네, 자세한 내용 보내드릴게요.', avatar: 'https://placehold.co/100x100.png', aiHint: 'portrait photography' },
    { id: 2, name: '존 스미스', lastMessage: '좋아요! 다음 주에 연락해요.', avatar: 'https://placehold.co/100x100.png', aiHint: 'professional headshot' },
    { id: 3, name: '알렉스 레이', lastMessage: '이 코드 검토해 주실 수 있나요?', avatar: 'https://placehold.co/100x100.png', aiHint: 'developer portrait' },
];

const messages = [
    { id: 1, sender: '제인 도', text: '안녕하세요! 제 작품 "색수차"에 대한 메시지 봤어요. 관심 가져주셔서 감사합니다!', isOwn: false },
    { id: 2, sender: '나', text: '안녕하세요, 제인님! 정말 멋진 작품이에요. 아직 구매 가능한가요?', isOwn: true },
    { id: 3, sender: '제인 도', text: '네, 가능합니다! 마음에 드셨다니 기쁘네요. 원하시면 배송 및 결제에 대한 자세한 정보를 드릴 수 있어요.', isOwn: false },
    { id: 4, sender: '나', text: '네, 그렇게 해주시면 정말 좋겠어요. 감사합니다!', isOwn: true },
    { id: 5, sender: '제인 도', text: '네, 자세한 내용 보내드릴게요.', isOwn: false },
];


export function ChatInterface() {
    return (
        <div className="h-[calc(100vh-4rem)] flex">
            <aside className="w-1/4 min-w-[280px] max-w-[350px] bg-card border-r flex flex-col">
                <div className="p-4 border-b">
                    <h2 className="text-2xl font-bold font-headline">메시지</h2>
                     <div className="relative mt-2">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="메시지 검색..." className="pl-8" />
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
                        <Input placeholder="메시지를 입력하세요..." className="pr-24" />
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
