import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '@/components/providers';
import { Toaster } from '@/components/ui/toaster';
import { SidebarProvider, Sidebar, SidebarInset } from '@/components/ui/sidebar';
import { MainSidebar } from '@/components/layout/main-sidebar';
import { MusicPlayer } from '@/components/layout/music-player';
import { MainHeader } from '@/components/layout/main-header';

export const metadata: Metadata = {
  title: 'Harmonia',
  description: 'Your world of music, personalized.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased bg-background text-foreground">
        <Providers>
          <SidebarProvider>
            <div className="relative flex min-h-screen">
              <MainSidebar />
              <SidebarInset className="bg-background">
                <div className="flex flex-col h-full">
                  <MainHeader />
                  <main className="flex-1 px-4 sm:px-6 lg:px-8 pb-24">
                    {children}
                  </main>
                </div>
              </SidebarInset>
            </div>
            <MusicPlayer />
            <Toaster />
          </SidebarProvider>
        </Providers>
      </body>
    </html>
  );
}
