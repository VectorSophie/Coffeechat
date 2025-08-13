"use client";

import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import type { Event } from '@/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';

interface EventCalendarProps {
  events: Event[];
}

export function EventCalendar({ events }: EventCalendarProps) {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  
  const eventDates = events.map(e => e.date);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Calendar</CardTitle>
        <CardDescription>Select a date to see events.</CardDescription>
      </CardHeader>
      <CardContent className="flex justify-center">
        <Calendar
          mode="single"
          selected={date}
          onSelect={setDate}
          className="rounded-md"
          modifiers={{
            event: eventDates,
          }}
          modifiersStyles={{
            event: {
              color: 'hsl(var(--primary-foreground))',
              backgroundColor: 'hsl(var(--primary))',
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
