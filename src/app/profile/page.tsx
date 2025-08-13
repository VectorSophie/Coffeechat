import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Mail, Linkedin, MapPin } from "lucide-react";
import Image from "next/image";

const user = {
    name: '제인 도',
    title: '현대 미술가 & ESG 옹호자',
    location: '미국 뉴욕',
    avatarUrl: 'https://placehold.co/128x128.png',
    aiHint: 'portrait photography',
    bannerUrl: 'https://placehold.co/1200x300.png',
    aiHintBanner: 'abstract art',
    bio: "현대 미술가로서 저는 예술과 기술의 교차점을 탐구하며, 포용적이고 생각을 자극하는 경험을 만드는 데 중점을 둡니다. 제 작업은 사회 및 환경 문제에 대한 대화를 촉발하는 것을 목표로 합니다. 저는 긍정적인 변화를 위해 창의성을 활용하고, 더 지속 가능하고 공평한 미래를 만들기 위해 같은 생각을 가진 사람들과 연결되는 것에 열정적입니다.",
    skills: ['유화', '디지털 아트', '큐레이팅', 'ESG 전략', '커뮤니티 빌딩', '대중 연설'],
    experience: [
        {
            title: '수석 아티스트',
            company: '변화를 위한 예술 재단',
            period: '2020 - 현재',
            description: '환경 및 사회적 주제에 초점을 맞춘 전시를 기획하고 참여했습니다. 소외된 배경의 신진 예술가들을 멘토링했습니다.'
        },
        {
            title: '프리랜서 아티스트',
            company: '자영업',
            period: '2016 - 2020',
            description: '개인 및 기업 고객을 위한 커미션을 완료했습니다. 전통 및 디지털 미디어를 혼합한 독특한 스타일을 개발했습니다.'
        }
    ],
    education: [
        {
            institution: '로드아일랜드 디자인스쿨 (RISD)',
            degree: '미술 석사 (MFA), 디지털 + 미디어',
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
                     <Image src={user.bannerUrl} alt="프로필 배너" fill className="object-cover" data-ai-hint={user.aiHintBanner} />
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
                             <Button><Mail className="mr-2 h-4 w-4" /> 메시지 보내기</Button>
                             <Button variant="secondary"><Linkedin className="mr-2 h-4 w-4" /> 연결하기</Button>
                        </div>
                    </div>
                 </div>
            </Card>

            <div className="grid md:grid-cols-3 gap-6 mt-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader><CardTitle className="font-headline">소개</CardTitle></CardHeader>
                        <CardContent><p className="text-foreground/80">{user.bio}</p></CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="font-headline">경력</CardTitle></CardHeader>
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
                        <CardHeader><CardTitle className="font-headline">학력</CardTitle></CardHeader>
                        <CardContent>
                            <div className="font-bold text-lg">{user.education[0].institution}</div>
                            <div className="text-muted-foreground">{user.education[0].degree}</div>
                            <div className="text-sm text-muted-foreground">{user.education[0].period}</div>
                        </CardContent>
                    </Card>
                </div>

                <div className="md:col-span-1 space-y-6">
                     <Card>
                        <CardHeader><CardTitle className="font-headline">기술</CardTitle></CardHeader>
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
