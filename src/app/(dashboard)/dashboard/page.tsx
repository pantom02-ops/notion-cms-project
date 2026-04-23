import { Activity, DollarSign, TrendingUp, Users } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const stats = [
  {
    title: "총 수익",
    value: "₩12,340,000",
    change: "+20.1%",
    icon: DollarSign,
    trend: "up",
  },
  {
    title: "활성 사용자",
    value: "2,350",
    change: "+15.3%",
    icon: Users,
    trend: "up",
  },
  {
    title: "이번 달 판매",
    value: "1,234",
    change: "+7.4%",
    icon: TrendingUp,
    trend: "up",
  },
  {
    title: "활성 세션",
    value: "573",
    change: "+201",
    icon: Activity,
    trend: "up",
  },
];

const recentActivity = [
  { name: "김철수", email: "kim@example.com", amount: "₩45,000", status: "완료" },
  { name: "이영희", email: "lee@example.com", amount: "₩12,500", status: "처리중" },
  { name: "박민준", email: "park@example.com", amount: "₩89,000", status: "완료" },
  { name: "최수진", email: "choi@example.com", amount: "₩33,000", status: "대기" },
  { name: "정태양", email: "jung@example.com", amount: "₩67,500", status: "완료" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">안녕하세요!</h2>
        <p className="text-muted-foreground">오늘의 현황을 확인하세요.</p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  {stat.title}
                </CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-emerald-500">{stat.change}</span>{" "}
                  지난 달 대비
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 탭 섹션 */}
      <Tabs defaultValue="activity">
        <TabsList>
          <TabsTrigger value="activity">최근 활동</TabsTrigger>
          <TabsTrigger value="analytics">애널리틱스</TabsTrigger>
        </TabsList>
        <TabsContent value="activity" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>최근 거래</CardTitle>
              <CardDescription>이번 달 총 265건의 거래가 발생했습니다.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((item) => (
                  <div
                    key={item.email}
                    className="flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="text-xs">
                          {item.name.slice(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Badge
                        variant={
                          item.status === "완료"
                            ? "default"
                            : item.status === "처리중"
                            ? "secondary"
                            : "outline"
                        }
                      >
                        {item.status}
                      </Badge>
                      <span className="text-sm font-medium">{item.amount}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="analytics" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle>애널리틱스</CardTitle>
              <CardDescription>차트 및 분석 데이터를 여기에 추가하세요.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex h-48 items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground">
                차트 컴포넌트를 여기에 추가하세요
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
