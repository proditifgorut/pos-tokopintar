import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  DownloadIcon,
  TrendingUpIcon,
  TrendingDownIcon,
  LightbulbIcon,
  BarChart3Icon,
  LineChartIcon,
  PieChartIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const SalesAnalytics = () => {
  const [period, setPeriod] = useState("weekly");

  // Mock data for charts and analytics
  const salesData = {
    daily: { total: "Rp 2.450.000", growth: "+12%", transactions: 45 },
    weekly: { total: "Rp 15.780.000", growth: "+8%", transactions: 312 },
    monthly: { total: "Rp 68.350.000", growth: "+15%", transactions: 1245 },
    yearly: { total: "Rp 825.600.000", growth: "+22%", transactions: 15420 },
  };

  const topProducts = [
    {
      name: "Mie Instan Goreng",
      sales: "Rp 2.450.000",
      quantity: 350,
      growth: "+15%",
    },
    {
      name: "Beras Premium 5kg",
      sales: "Rp 2.100.000",
      quantity: 42,
      growth: "+8%",
    },
    {
      name: "Teh Botol 350ml",
      sales: "Rp 1.875.000",
      quantity: 250,
      growth: "+12%",
    },
    {
      name: "Kopi Sachet",
      sales: "Rp 1.650.000",
      quantity: 330,
      growth: "+5%",
    },
    {
      name: "Minyak Goreng 1L",
      sales: "Rp 1.425.000",
      quantity: 95,
      growth: "-3%",
    },
  ];

  const aiInsights = [
    {
      title: "Produk Terlaris",
      description:
        "Mie Instan Goreng adalah produk terlaris minggu ini. Pertimbangkan untuk menambah stok dan membuat promosi bundling.",
      type: "positive",
    },
    {
      title: "Jam Ramai",
      description:
        "Penjualan tertinggi terjadi antara jam 16:00-19:00. Pertimbangkan untuk menambah staf pada jam tersebut.",
      type: "info",
    },
    {
      title: "Tren Menurun",
      description:
        "Penjualan Minyak Goreng 1L menurun 3% dibanding periode sebelumnya. Periksa harga kompetitor atau buat promosi khusus.",
      type: "warning",
    },
  ];

  return (
    <div className="p-6 bg-background min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Analisis Penjualan</h1>
          <p className="text-muted-foreground">
            Pantau dan analisis performa penjualan toko Anda
          </p>
        </div>
        <div className="flex items-center gap-4">
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Pilih Periode" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="daily">Harian</SelectItem>
              <SelectItem value="weekly">Mingguan</SelectItem>
              <SelectItem value="monthly">Bulanan</SelectItem>
              <SelectItem value="yearly">Tahunan</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="icon">
            <DownloadIcon className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Penjualan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-baseline justify-between">
              <div className="text-2xl font-bold">
                {salesData[period].total}
              </div>
              <Badge
                variant={
                  salesData[period].growth.startsWith("+")
                    ? "default"
                    : "destructive"
                }
                className="flex items-center"
              >
                {salesData[period].growth.startsWith("+") ? (
                  <TrendingUpIcon className="h-3 w-3 mr-1" />
                ) : (
                  <TrendingDownIcon className="h-3 w-3 mr-1" />
                )}
                {salesData[period].growth}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Jumlah Transaksi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {salesData[period].transactions}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Rata-rata per Transaksi
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {`Rp ${Math.round(parseInt(salesData[period].total.replace(/[^0-9]/g, "")) / salesData[period].transactions).toLocaleString("id-ID")}`}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tren Penjualan</CardTitle>
            <CardDescription>
              Perbandingan penjualan periode {period}
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            {/* Placeholder for actual chart */}
            <div className="w-full h-full flex items-center justify-center bg-muted/20 rounded-md">
              <LineChartIcon className="h-16 w-16 text-muted-foreground/50" />
              <span className="ml-2 text-muted-foreground">
                Grafik Tren Penjualan
              </span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribusi Kategori</CardTitle>
            <CardDescription>Persentase penjualan per kategori</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px] flex items-center justify-center">
            {/* Placeholder for actual chart */}
            <div className="w-full h-full flex items-center justify-center bg-muted/20 rounded-md">
              <PieChartIcon className="h-16 w-16 text-muted-foreground/50" />
              <span className="ml-2 text-muted-foreground">
                Grafik Distribusi
              </span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Top Products and AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Produk Terlaris</CardTitle>
            <CardDescription>
              5 produk dengan penjualan tertinggi
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between border-b pb-2 last:border-0"
                >
                  <div>
                    <p className="font-medium">{product.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {product.quantity} unit terjual
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium">{product.sales}</p>
                    <Badge
                      variant={
                        product.growth.startsWith("+")
                          ? "default"
                          : "destructive"
                      }
                      className="text-xs"
                    >
                      {product.growth}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Wawasan AI</CardTitle>
              <CardDescription>
                Rekomendasi berdasarkan analisis data
              </CardDescription>
            </div>
            <LightbulbIcon className="h-5 w-5 text-yellow-500" />
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {aiInsights.map((insight, index) => (
                <div
                  key={index}
                  className="p-3 rounded-lg bg-muted/30 border-l-4 border-l-primary"
                >
                  <h4 className="font-semibold flex items-center gap-2">
                    {insight.title}
                    <Badge
                      variant={
                        insight.type === "positive"
                          ? "default"
                          : insight.type === "warning"
                            ? "destructive"
                            : "secondary"
                      }
                    >
                      {insight.type === "positive"
                        ? "Peluang"
                        : insight.type === "warning"
                          ? "Perhatian"
                          : "Info"}
                    </Badge>
                  </h4>
                  <p className="text-sm mt-1">{insight.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Financial Performance */}
      <Card className="mt-6">
        <CardHeader>
          <CardTitle>Performa Keuangan</CardTitle>
          <CardDescription>
            Ringkasan laba dan margin periode {period}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="revenue">
            <TabsList className="mb-4">
              <TabsTrigger value="revenue">Pendapatan</TabsTrigger>
              <TabsTrigger value="profit">Laba</TabsTrigger>
              <TabsTrigger value="expenses">Pengeluaran</TabsTrigger>
            </TabsList>
            <TabsContent
              value="revenue"
              className="h-[250px] flex items-center justify-center"
            >
              <div className="w-full h-full flex items-center justify-center bg-muted/20 rounded-md">
                <BarChart3Icon className="h-16 w-16 text-muted-foreground/50" />
                <span className="ml-2 text-muted-foreground">
                  Grafik Pendapatan
                </span>
              </div>
            </TabsContent>
            <TabsContent
              value="profit"
              className="h-[250px] flex items-center justify-center"
            >
              <div className="w-full h-full flex items-center justify-center bg-muted/20 rounded-md">
                <BarChart3Icon className="h-16 w-16 text-muted-foreground/50" />
                <span className="ml-2 text-muted-foreground">Grafik Laba</span>
              </div>
            </TabsContent>
            <TabsContent
              value="expenses"
              className="h-[250px] flex items-center justify-center"
            >
              <div className="w-full h-full flex items-center justify-center bg-muted/20 rounded-md">
                <BarChart3Icon className="h-16 w-16 text-muted-foreground/50" />
                <span className="ml-2 text-muted-foreground">
                  Grafik Pengeluaran
                </span>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
};

export default SalesAnalytics;
