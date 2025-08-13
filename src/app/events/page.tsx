import { EventCalendar } from '@/components/events/event-calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CalendarPlus, Video, MapPin, Users } from 'lucide-react';
import type { Event } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

const events: Event[] = [
  {
    id: '1',
    title: '창작자들과의 가상 커피챗',
    date: new Date(new Date().setDate(new Date().getDate() + 3)),
    description: '다른 예술가 및 디자이너들과 만나기 위한 비공식적인 대화 시간입니다.',
    type: '커피챗',
    location: 'Google Meet',
    isVirtual: true,
  },
  {
    id: '2',
    title: 'ESG 영향 워크숍',
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    description: '창의적인 프로젝트에 사회적 가치를 통합하는 방법을 배워보세요.',
    type: '워크숍',
    location: '서울시 강남구 테헤란로 123',
    isVirtual: false,
  },
  {
    id: '3',
    title: '전시회 오프닝: "색수차"',
    date: new Date(new Date().setDate(new Date().getDate() + 15)),
    description: "제인 도의 새 전시회 개막을 축하해주세요.",
    type: '전시회 오프닝',
    location: '커뮤니티 아트 갤러리',
    isVirtual: false,
  },
];

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline">이벤트 & 일정</h1>
          <p className="text-lg text-muted-foreground">
            워크숍, 강연, 커피챗을 통해 커뮤니티와 연결되세요.
          </p>
        </div>
        <Button>
          <CalendarPlus className="mr-2 h-4 w-4" /> 이벤트 예약하기
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">예정된 이벤트</CardTitle>
              <CardDescription>다음 모임에 참여하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {events.map((event, index) => (
                  <div key={event.id}>
                    <div className="flex flex-col sm:flex-row gap-4">
                       <div className="flex-shrink-0 text-center sm:text-left">
                          <p className="text-lg font-bold text-primary">{event.date.toLocaleDateString('ko-KR', { month: 'short' })}</p>
                          <p className="text-3xl font-bold">{event.date.getDate()}</p>
                       </div>
                       <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                             <Badge variant={event.type === '워크숍' ? 'default' : 'secondary'}>{event.type}</Badge>
                             <div className="flex items-center text-muted-foreground text-sm gap-1">
                                {event.isVirtual ? <Video className="w-4 h-4"/> : <MapPin className="w-4 h-4" />}
                                <span>{event.location}</span>
                             </div>
                          </div>
                          <h3 className="text-xl font-bold font-headline">{event.title}</h3>
                          <p className="text-muted-foreground text-sm mb-3">{event.description}</p>
                          <Button size="sm">
                             {event.isVirtual ? "Meet 링크 받기" : "참석 예약"}
                          </Button>
                       </div>
                    </div>
                    {index < events.length -1 && <Separator className="mt-6" />}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <EventCalendar events={events}/>
        </div>
      </div>
    </div>
  );
}
