import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  ArrowUpIcon,
  BarChart3Icon,
  CreditCardIcon,
  PackageIcon,
  ShoppingCartIcon,
  TrendingUpIcon,
  UsersIcon,
  AlertCircleIcon,
  SettingsIcon,
} from "lucide-react";

const Home = () => {
  // Mock data for dashboard metrics
  const metrics = {
    dailySales: {
      amount: "Rp 2.450.000",
      percentage: 12,
      isUp: true,
    },
    inventory: {
      total: 156,
      lowStock: 8,
    },
    topProducts: [
      { name: "Mie Instan", sales: 42 },
      { name: "Susu UHT", sales: 38 },
      { name: "Rokok Filter", sales: 35 },
    ],
  };

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-primary">
            Toko Pintar
          </h1>
          <p className="text-muted-foreground">Selamat datang kembali, Budi!</p>
        </div>
        <div className="flex items-center mt-4 md:mt-0">
          <Button variant="outline" size="sm" className="mr-2">
            <AlertCircleIcon className="h-4 w-4 mr-2" />
            Bantuan
          </Button>
          <Avatar>
            <AvatarImage
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=owner"
              alt="User"
            />
            <AvatarFallback>BP</AvatarFallback>
          </Avatar>
        </div>
      </header>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {/* Daily Sales Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Penjualan Hari Ini
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">
                  {metrics.dailySales.amount}
                </p>
                <div className="flex items-center mt-1">
                  {metrics.dailySales.isUp ? (
                    <Badge
                      variant="outline"
                      className="bg-green-50 text-green-700 border-green-200"
                    >
                      <ArrowUpIcon className="h-3 w-3 mr-1" />
                      {metrics.dailySales.percentage}%
                    </Badge>
                  ) : (
                    <Badge
                      variant="outline"
                      className="bg-red-50 text-red-700 border-red-200"
                    >
                      <ArrowUpIcon className="h-3 w-3 mr-1 rotate-180" />
                      {metrics.dailySales.percentage}%
                    </Badge>
                  )}
                  <span className="text-xs text-muted-foreground ml-2">
                    vs kemarin
                  </span>
                </div>
              </div>
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                <TrendingUpIcon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Inventory Status Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Status Inventaris
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-2xl font-bold">
                  {metrics.inventory.total} Produk
                </p>
                <div className="flex items-center mt-1">
                  <Badge
                    variant="outline"
                    className="bg-amber-50 text-amber-700 border-amber-200"
                  >
                    {metrics.inventory.lowStock} Stok Menipis
                  </Badge>
                </div>
              </div>
              <div className="h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                <PackageIcon className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Top Products Card */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Produk Terlaris
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {metrics.topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between">
                  <span className="text-sm">{product.name}</span>
                  <div className="flex items-center">
                    <span className="text-sm font-medium mr-2">
                      {product.sales}
                    </span>
                    <Progress
                      value={product.sales}
                      max={50}
                      className="h-2 w-16"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Action Buttons */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button
          variant="outline"
          size="lg"
          className="h-32 flex flex-col items-center justify-center border-2 hover:border-primary hover:bg-primary/5"
          onClick={() => (window.location.href = "/pos")}
        >
          <ShoppingCartIcon className="h-8 w-8 mb-2" />
          <span>Kasir</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="h-32 flex flex-col items-center justify-center border-2 hover:border-primary hover:bg-primary/5"
          onClick={() => (window.location.href = "/products")}
        >
          <PackageIcon className="h-8 w-8 mb-2" />
          <span>Produk</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="h-32 flex flex-col items-center justify-center border-2 hover:border-primary hover:bg-primary/5"
          onClick={() => (window.location.href = "/reports")}
        >
          <BarChart3Icon className="h-8 w-8 mb-2" />
          <span>Laporan</span>
        </Button>

        <Button
          variant="outline"
          size="lg"
          className="h-32 flex flex-col items-center justify-center border-2 hover:border-primary hover:bg-primary/5"
          onClick={() => (window.location.href = "/customers")}
        >
          <UsersIcon className="h-8 w-8 mb-2" />
          <span>Pelanggan</span>
        </Button>
      </div>

      <Separator className="my-6" />

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-lg font-medium mb-4">Aksi Cepat</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Button variant="secondary" className="justify-start">
            <CreditCardIcon className="h-4 w-4 mr-2" />
            Transaksi Baru
          </Button>
          <Button variant="secondary" className="justify-start">
            <PackageIcon className="h-4 w-4 mr-2" />
            Tambah Produk
          </Button>
          <Button variant="secondary" className="justify-start">
            <BarChart3Icon className="h-4 w-4 mr-2" />
            Laporan Harian
          </Button>
          <Button variant="secondary" className="justify-start">
            <SettingsIcon className="h-4 w-4 mr-2" />
            Pengaturan
          </Button>
        </div>
      </div>

      {/* AI Recommendations */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100">
        <CardHeader>
          <CardTitle className="text-blue-700">Rekomendasi AI</CardTitle>
          <CardDescription>Wawasan cerdas untuk bisnis Anda</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="bg-white p-3 rounded-md border border-blue-100">
            <p className="text-sm font-medium text-blue-800">Stok Menipis</p>
            <p className="text-sm text-gray-600">
              Susu UHT dan Gula Pasir akan habis dalam 3 hari berdasarkan pola
              penjualan. Segera restok!
            </p>
          </div>
          <div className="bg-white p-3 rounded-md border border-blue-100">
            <p className="text-sm font-medium text-blue-800">Tren Penjualan</p>
            <p className="text-sm text-gray-600">
              Penjualan tertinggi terjadi pada pukul 16:00-18:00. Pertimbangkan
              untuk menambah staf pada jam tersebut.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Home;
