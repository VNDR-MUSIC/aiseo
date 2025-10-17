"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const seoData = [
  { month: "Jan", organic: 186, paid: 80 },
  { month: "Feb", organic: 305, paid: 200 },
  { month: "Mar", organic: 237, paid: 120 },
  { month: "Apr", organic: 73, paid: 190 },
  { month: "May", organic: 209, paid: 130 },
  { month: "Jun", organic: 214, paid: 140 },
]

const seoChartConfig = {
  organic: {
    label: "Organic",
    color: "hsl(var(--chart-1))",
  },
  paid: {
    label: "Paid",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

const geoData = [
    { country: "USA", users: 2134 },
    { country: "UK", users: 1892 },
    { country: "Germany", users: 1523 },
    { country: "Canada", users: 1245 },
    { country: "France", users: 978 },
    { country: "Japan", users: 850 },
    { country: "India", users: 765 },
]

const geoChartConfig = {
    users: {
        label: "Users",
        color: "hsl(var(--chart-1))",
    },
} satisfies ChartConfig

const audienceData = [
  { date: "24-01-01", new: 52, returning: 120 },
  { date: "24-01-08", new: 65, returning: 145 },
  { date: "24-01-15", new: 78, returning: 150 },
  { date: "24-01-22", new: 90, returning: 180 },
  { date: "24-01-29", new: 110, returning: 175 },
  { date: "24-02-05", new: 95, returning: 210 },
];

const audienceChartConfig = {
  new: {
    label: "New Users",
    color: "hsl(var(--chart-1))",
  },
  returning: {
    label: "Returning Users",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig;

export default function DashboardPage() {
  return (
    <div className="grid gap-6">
        <div className="space-y-2">
            <h1 className="font-headline text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Here&apos;s a quick overview of your performance.</p>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">SEO Performance</CardTitle>
                    <CardDescription>Organic vs. Paid Traffic</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={seoChartConfig} className="h-64 w-full">
                    <BarChart accessibilityLayer data={seoData}>
                        <CartesianGrid vertical={false} />
                        <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                        />
                        <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent indicator="dot" />}
                        />
                        <Bar dataKey="organic" fill="var(--color-organic)" radius={4} />
                        <Bar dataKey="paid" fill="var(--color-paid)" radius={4} />
                    </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Audience Growth</CardTitle>
                    <CardDescription>New vs. Returning Users (Weekly)</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={audienceChartConfig} className="h-64 w-full">
                    <LineChart
                        accessibilityLayer
                        data={audienceData}
                        margin={{ left: 12, right: 12 }}
                    >
                        <CartesianGrid vertical={false} />
                        <XAxis
                            dataKey="date"
                            tickLine={false}
                            axisLine={false}
                            tickMargin={8}
                            tickFormatter={(value) => value.slice(-5)}
                        />
                        <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent hideLabel />}
                        />
                        <Line
                            dataKey="returning"
                            type="natural"
                            stroke="var(--color-returning)"
                            strokeWidth={2}
                            dot={false}
                        />
                        <Line
                            dataKey="new"
                            type="natural"
                            stroke="var(--color-new)"
                            strokeWidth={2}
                            dot={false}
                        />
                    </LineChart>
                    </ChartContainer>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">Geolocation Data</CardTitle>
                    <CardDescription>Top countries by user count</CardDescription>
                </CardHeader>
                <CardContent>
                    <ChartContainer config={geoChartConfig} className="h-64 w-full">
                        <BarChart accessibilityLayer data={geoData} layout="vertical">
                            <CartesianGrid horizontal={false} />
                            <YAxis
                                dataKey="country"
                                type="category"
                                tickLine={false}
                                tickMargin={10}
                                axisLine={false}
                                width={60}
                            />
                            <XAxis type="number" hide />
                            <ChartTooltip
                            cursor={false}
                            content={<ChartTooltipContent indicator="dot" />}
                            />
                            <Bar dataKey="users" fill="var(--color-users)" radius={4} />
                        </BarChart>
                    </ChartContainer>
                </CardContent>
            </Card>
        </div>
    </div>
  )
}
