"use client";

import Image from "next/image";
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from "@/components/ui/badge";
import { Phone, Info, Users, ShieldAlert, Heart, HeartHandshake } from 'lucide-react';

export default function AboutPage() {
  return (
    <AppLayout>
      <div className="flex flex-1 flex-col gap-8 p-4 md:p-8 max-w-4xl mx-auto w-full">
        
        <div>
          <h1 className="font-headline text-4xl font-black tracking-tight text-primary flex items-center gap-3">
            <Info className="h-8 w-8 text-primary" />
            About LifeLine
          </h1>
          <p className="text-muted-foreground text-lg mt-2">
            Learn more about our mission, emergency contacts, and the team behind the app.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* App Information */}
          <Card className="border-2 border-primary/20 shadow-md">
            <CardHeader className="bg-primary/5 pb-4">
              <CardTitle className="flex items-center gap-2 text-2xl font-black">
                <HeartHandshake className="h-6 w-6 text-primary" />
                Our Mission
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">LifeLine</strong> is a dedicated platform designed to bridge the gap between blood donors and those in critical need. By connecting hospitals, blood banks, and willing donors in real-time, our goal is to ensure that no life is lost due to a shortage of blood.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Your blood is the bridge between hope and a heartbeat. Be the reason someone survives.
              </p>
            </CardContent>
          </Card>

          {/* Emergency Contacts */}
          <Card className="border-2 border-destructive/20 shadow-md">
            <CardHeader className="bg-destructive/5 pb-4">
              <CardTitle className="flex items-center gap-2 text-2xl font-black text-destructive">
                <ShieldAlert className="h-6 w-6" />
                Emergency Contacts
              </CardTitle>
              <CardDescription>24/7 Support and Emergency Lines</CardDescription>
            </CardHeader>
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-destructive" />
                  <span className="font-bold">National Emergency</span>
                </div>
                <span className="font-black text-lg">112</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                <div className="flex items-center gap-3">
                  <Heart className="h-5 w-5 text-destructive" />
                  <span className="font-bold">Ambulance</span>
                </div>
                <span className="font-black text-lg">108</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50 border">
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <span className="font-bold">LifeLine Support</span>
                </div>
                <a href="tel:18001234567" className="font-black text-primary hover:underline">
                  1800-123-4567
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* App Owners */}
        <Card className="border-2 border-primary/10 shadow-md">
          <CardHeader className="bg-muted/30 pb-4">
            <CardTitle className="flex items-center gap-2 text-2xl font-black">
              <Users className="h-6 w-6 text-primary" />
              App Owners & Creators
            </CardTitle>
            <CardDescription>The dedicated team behind LifeLine</CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid gap-4 sm:grid-cols-3">
              
              <div className="flex flex-col items-center p-4 text-center border rounded-xl bg-background shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
                <div className="h-40 w-40 rounded-full bg-primary/10 flex items-center justify-center mb-4 overflow-hidden border-4 border-primary/20 shadow-inner">
                  <Image src="/tushar_photo.jpg" alt="Tushar S Kattimani" width={160} height={160} className="h-full w-full object-cover object-[50%_25%] hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-bold text-lg">Tushar S Kattimani</h3>
              </div>

              <div className="flex flex-col items-center p-4 text-center border rounded-xl bg-background shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
                <div className="h-40 w-40 rounded-full bg-primary/10 flex items-center justify-center mb-4 overflow-hidden border-4 border-primary/20 shadow-inner">
                  <Image src="/shreyas.jpeg" alt="Shreyas Jorapur" width={160} height={160} className="h-full w-full object-cover object-[50%_25%] hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-bold text-lg">Shreyas Jorapur</h3>
              </div>

              <div className="flex flex-col items-center p-4 text-center border rounded-xl bg-background shadow-sm hover:shadow-md hover:border-primary/50 transition-all">
                <div className="h-40 w-40 rounded-full bg-primary/10 flex items-center justify-center mb-4 overflow-hidden border-4 border-primary/20 shadow-inner">
                  <Image src="/sumit.jpeg" alt="Sumit Shetti" width={160} height={160} className="h-full w-full object-cover object-[50%_25%] hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 className="font-bold text-lg">Sumit Shetti</h3>
              </div>

            </div>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
