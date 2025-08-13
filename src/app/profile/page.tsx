import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";

const user = {
    name: 'Jane Doe',
    title: 'Contemporary Artist & ESG Advocate',
    location: 'New York, USA',
    avatarUrl: 'https://placehold.co/128x128.png',
    aiHint: 'portrait photography',
    bannerUrl: 'https://placehold.co/1200x300.png',
    aiHintBanner: 'abstract art',
    bio: "As a contemporary artist, I explore the intersection of art and technology, focusing on creating inclusive and thought-provoking experiences. My work aims to spark dialogue around social and environmental issues. I'm passionate about leveraging creativity for positive change and connecting with like-minded individuals to build a more sustainable and equitable future.",
    skills: ['Oil Painting', 'Digital Art', 'Curating', 'ESG Strategy', 'Community Building', 'Public Speaking'],
    experience: [
        {
            title: 'Lead Artist',
            company: 'Art for Change Foundation',
            period: '2020 - Present',
            description: 'Curated and contributed to exhibitions focused on environmental and social themes. Mentored emerging artists from underrepresented backgrounds.'
        },
        {
            title: 'Freelance Artist',
            company: 'Self-Employed',
            period: '2016 - 2020',
            description: 'Completed commissions for private and corporate clients. Developed a unique style blending traditional and digital media.'
        }
    ],
    education: [
        {
            institution: 'Rhode Island School of Design (RISD)',
            degree: 'Master of Fine Arts (MFA), Digital + Media',
            period: '2014 - 2016'
        }
    ]
};

export default function ProfilePage() {
    return (
        <div className="bg-muted/30">
        <div className="container mx-auto px-4 py-8">
            <Card className="overflow-hidden">
                 <div className="relative h-48 md:h-64 w-full">
                     <Image src={user.bannerUrl} alt="Profile banner" fill className="object-cover" data-ai-hint={user.aiHintBanner} />
                 </div>
                 <div className="p-6">
                    <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-24 sm:-mt-20">
                        <Avatar className="w-32 h-32 border-4 border-card ring-4 ring-primary">
                            <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint={user.aiHint} />
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="sm:ml-6 mt-4 sm:mt-0 text-center sm:text-left">
                           <h1 className="text-3xl font-bold font-headline">{user.name}</h1>
                           <p className="text-md text-muted-foreground">{user.title}</p>
                           <div className="flex items-center justify-center sm:justify-start gap-2 text-sm text-muted-foreground mt-1">
                                <MapPin className="w-4 h-4" />
                                <span>{user.location}</span>
                           </div>
                        </div>
                        <div className="sm:ml-auto mt-4 sm:mt-0 flex gap-2">
                             <Button><Mail className="mr-2 h-4 w-4" /> Message</Button>
                             <Button variant="secondary"><Linkedin className="mr-2 h-4 w-4" /> Connect</Button>
                        </div>
                    </div>
                 </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="font-headline">About</CardTitle></CardHeader>
                        <CardContent><p className="text-foreground/80">{user.bio}</p></CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="font-headline">Experience</CardTitle></CardHeader>
                        <CardContent className="space-y-6">
                           {user.experience.map((exp, index) => (
                               <div key={index}>
                                   <div className="flex gap-4">
                                       <div className="font-bold text-lg">{exp.title}</div>
                                       <div className="text-muted-foreground">{exp.company}</div>
                                   </div>
                                   <div className="text-sm text-muted-foreground mb-2">{exp.period}</div>
                                   <p className="text-foreground/80">{exp.description}</p>
                                   {index < user.experience.length - 1 && <Separator className="mt-6" />}
                               </div>
                           ))}
                        </CardContent>
                    </Card>
                     <Card>
                        <CardHeader><CardTitle className="font-headline">Education</CardTitle></CardHeader>
                        <CardContent>
                            <div className="font-bold text-lg">{user.education[0].institution}</div>
                            <div className="text-muted-foreground">{user.education[0].degree}</div>
                            <div className="text-sm text-muted-foreground">{user.education[0].period}</div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-1 space-y-6">
                     <Card>
                        <CardHeader><CardTitle className="font-headline">Skills</CardTitle></CardHeader>
                        <CardContent className="flex flex-wrap gap-2">
                           {user.skills.map(skill => (
                               <Badge key={skill} variant="outline">{skill}</Badge>
                           ))}
                        </CardContent>
                    </Card>
                </div>
            </div>

        </div>
        </div>
    );
}
