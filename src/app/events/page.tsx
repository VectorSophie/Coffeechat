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
    title: 'Virtual Coffee with Creatives',
    date: new Date(new Date().setDate(new Date().getDate() + 3)),
    description: 'An informal chat to meet other artists and designers.',
    type: 'Coffee Chat',
    location: 'Google Meet',
    isVirtual: true,
  },
  {
    id: '2',
    title: 'ESG Impact Workshop',
    date: new Date(new Date().setDate(new Date().getDate() + 7)),
    description: 'Learn how to integrate social good into your creative projects.',
    type: 'Workshop',
    location: '123 Main St, Anytown',
    isVirtual: false,
  },
  {
    id: '3',
    title: 'Exhibition Opening: "Chromatic Aberration"',
    date: new Date(new Date().setDate(new Date().getDate() + 15)),
    description: "Celebrate the launch of Jane Doe's new exhibition.",
    type: 'Exhibition Opening',
    location: 'Community Art Gallery',
    isVirtual: false,
  },
];

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-4xl font-bold font-headline">Events & Scheduling</h1>
          <p className="text-lg text-muted-foreground">
            Connect with the community through workshops, talks, and coffee chats.
          </p>
        </div>
        <Button>
          <CalendarPlus className="mr-2 h-4 w-4" /> Schedule an Event
        </Button>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
           <Card>
            <CardHeader>
              <CardTitle className="font-headline">Upcoming Events</CardTitle>
              <CardDescription>Join us for our next gathering.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {events.map((event, index) => (
                  <div key={event.id}>
                    <div className="flex flex-col sm:flex-row gap-4">
                       <div className="flex-shrink-0 text-center sm:text-left">
                          <p className="text-lg font-bold text-primary">{event.date.toLocaleDateString('en-US', { month: 'short' })}</p>
                          <p className="text-3xl font-bold">{event.date.getDate()}</p>
                       </div>
                       <div className="flex-grow">
                          <div className="flex items-center gap-2 mb-1">
                             <Badge variant={event.type === 'Workshop' ? 'default' : 'secondary'}>{event.type}</Badge>
                             <div className="flex items-center text-muted-foreground text-sm gap-1">
                                {event.isVirtual ? <Video className="w-4 h-4"/> : <MapPin className="w-4 h-4" />}
                                <span>{event.location}</span>
                             </div>
                          </div>
                          <h3 className="text-xl font-bold font-headline">{event.title}</h3>
                          <p className="text-muted-foreground text-sm mb-3">{event.description}</p>
                          <Button size="sm">
                             {event.isVirtual ? "Get Meet Link" : "RSVP"}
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
