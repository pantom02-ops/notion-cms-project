import Link from "next/link";
import { ArrowRight, Box, Layers, Palette, Zap } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Zap,
    title: "Next.js 15",
    description: "App Router, Server Components, Streaming을 기본 지원합니다.",
  },
  {
    icon: Palette,
    title: "shadcn/ui",
    description: "Radix UI 기반의 접근성 높은 컴포넌트가 포함되어 있습니다.",
  },
  {
    icon: Layers,
    title: "Tailwind CSS v4",
    description: "최신 Tailwind CSS로 빠르게 UI를 구성하세요.",
  },
  {
    icon: Box,
    title: "TypeScript",
    description: "완전한 타입 안전성으로 생산성을 높이세요.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        {/* 히어로 섹션 */}
        <section className="container mx-auto flex flex-col items-center justify-center gap-6 px-4 py-24 text-center md:py-32">
          <Badge variant="secondary" className="mb-2">
            Next.js + shadcn/ui 스타터킷
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            빠르게 시작하는
            <br />
            <span className="text-primary">프로덕션 레디</span> 템플릿
          </h1>
          <p className="max-w-[600px] text-lg text-muted-foreground">
            Next.js, shadcn/ui, Tailwind CSS, TypeScript로 구성된 스타터킷.
            다크모드, 반응형 레이아웃, 공통 컴포넌트가 모두 포함되어 있습니다.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" asChild>
              <Link href="/dashboard">
                대시보드 보기
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="https://ui.shadcn.com" target="_blank" rel="noopener noreferrer">
                shadcn/ui 문서
              </Link>
            </Button>
          </div>
        </section>

        {/* 기능 카드 섹션 */}
        <section className="container mx-auto px-4 pb-24">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="transition-shadow hover:shadow-md">
                  <CardHeader>
                    <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription>{feature.description}</CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      <footer className="border-t py-6">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Next.js + shadcn/ui 스타터킷
        </div>
      </footer>
    </div>
  );
}
