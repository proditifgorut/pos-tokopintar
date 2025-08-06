import React, { useState } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Filter,
  BarChart2,
  AlertTriangle,
  ArrowUpDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  category: string;
  sku: string;
  lastUpdated: string;
}

const ProductManagement = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [showAddProductDialog, setShowAddProductDialog] = useState(false);

  // Mock data for products
  const mockProducts: Product[] = [
    {
      id: "1",
      name: "Indomie Goreng",
      price: 3500,
      stock: 45,
      category: "Makanan",
      sku: "MKN001",
      lastUpdated: "2023-06-15",
    },
    {
      id: "2",
      name: "Aqua 600ml",
      price: 4000,
      stock: 72,
      category: "Minuman",
      sku: "MNM001",
      lastUpdated: "2023-06-14",
    },
    {
      id: "3",
      name: "Sabun Lifebuoy",
      price: 3800,
      stock: 12,
      category: "Toiletries",
      sku: "TLT001",
      lastUpdated: "2023-06-10",
    },
    {
      id: "4",
      name: "Beras 1kg",
      price: 13000,
      stock: 8,
      category: "Sembako",
      sku: "SMB001",
      lastUpdated: "2023-06-12",
    },
    {
      id: "5",
      name: "Minyak Goreng 1L",
      price: 20000,
      stock: 5,
      category: "Sembako",
      sku: "SMB002",
      lastUpdated: "2023-06-13",
    },
    {
      id: "6",
      name: "Teh Pucuk 350ml",
      price: 5000,
      stock: 30,
      category: "Minuman",
      sku: "MNM002",
      lastUpdated: "2023-06-15",
    },
    {
      id: "7",
      name: "Oreo Original",
      price: 7500,
      stock: 25,
      category: "Makanan",
      sku: "MKN002",
      lastUpdated: "2023-06-11",
    },
  ];

  // Mock data for AI predictions
  const stockPredictions = [
    {
      id: "5",
      name: "Minyak Goreng 1L",
      currentStock: 5,
      recommendedStock: 15,
      reason: "Penjualan meningkat 30% dalam 2 minggu terakhir",
    },
    {
      id: "3",
      name: "Sabun Lifebuoy",
      currentStock: 12,
      recommendedStock: 25,
      reason: "Stok akan habis dalam 5 hari berdasarkan pola penjualan",
    },
    {
      id: "4",
      name: "Beras 1kg",
      currentStock: 8,
      recommendedStock: 20,
      reason: "Item terlaris minggu ini",
    },
  ];

  // Filter products based on search query and category
  const filteredProducts = mockProducts.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.sku.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Get unique categories for filter dropdown
  const categories = [
    "all",
    ...new Set(mockProducts.map((product) => product.category)),
  ];

  return (
    <div className="bg-background p-6 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Manajemen Produk</h1>
        <Button onClick={() => setShowAddProductDialog(true)}>
          <Plus className="mr-2 h-4 w-4" /> Tambah Produk
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Total Produk</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{mockProducts.length}</div>
            <p className="text-sm text-muted-foreground">7 kategori berbeda</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Nilai Inventaris</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">Rp 1.245.000</div>
            <p className="text-sm text-muted-foreground">
              Berdasarkan harga beli
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle>Stok Menipis</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-amber-500">3</div>
            <p className="text-sm text-muted-foreground">
              Perlu segera diisi ulang
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Prediksi Stok AI</CardTitle>
          <CardDescription>
            Rekomendasi berdasarkan pola penjualan dan tren
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stockPredictions.map((prediction) => (
              <div
                key={prediction.id}
                className="flex items-center justify-between p-3 border rounded-lg bg-muted/30"
              >
                <div>
                  <h3 className="font-medium">{prediction.name}</h3>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <AlertTriangle className="h-4 w-4 mr-1 text-amber-500" />
                    <span>
                      Stok: {prediction.currentStock} /{" "}
                      {prediction.recommendedStock}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {prediction.reason}
                  </p>
                </div>
                <Button size="sm" variant="outline">
                  Restok
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Produk</CardTitle>
          <div className="flex flex-col sm:flex-row gap-4 mt-4">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari produk atau SKU..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-2">
              <Select
                value={selectedCategory}
                onValueChange={setSelectedCategory}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Kategori" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === "all" ? "Semua Kategori" : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="icon">
                <BarChart2 className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[250px]">
                    <div className="flex items-center">
                      Nama Produk
                      <ArrowUpDown className="ml-2 h-4 w-4" />
                    </div>
                  </TableHead>
                  <TableHead>SKU</TableHead>
                  <TableHead>Kategori</TableHead>
                  <TableHead className="text-right">Harga</TableHead>
                  <TableHead className="text-right">Stok</TableHead>
                  <TableHead className="text-right">
                    Terakhir Diperbarui
                  </TableHead>
                  <TableHead className="text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell className="font-medium">
                        {product.name}
                      </TableCell>
                      <TableCell>{product.sku}</TableCell>
                      <TableCell>
                        <Badge variant="outline">{product.category}</Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        Rp {product.price.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <span
                          className={`font-medium ${product.stock < 10 ? "text-red-500" : ""}`}
                        >
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {product.lastUpdated}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell
                      colSpan={7}
                      className="text-center py-6 text-muted-foreground"
                    >
                      Tidak ada produk yang ditemukan
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      {/* Add Product Dialog */}
      <Dialog
        open={showAddProductDialog}
        onOpenChange={setShowAddProductDialog}
      >
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Tambah Produk Baru</DialogTitle>
            <DialogDescription>
              Tambahkan produk baru ke inventaris Anda. Unggah foto untuk
              pengenalan AI atau isi detail secara manual.
            </DialogDescription>
          </DialogHeader>

          <Tabs defaultValue="manual">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="manual">Input Manual</TabsTrigger>
              <TabsTrigger value="ai">Pengenalan AI</TabsTrigger>
            </TabsList>
            <TabsContent value="manual" className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nama Produk</label>
                  <Input placeholder="Masukkan nama produk" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">SKU</label>
                  <Input placeholder="SKU produk" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Kategori</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih kategori" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories
                        .filter((c) => c !== "all")
                        .map((category) => (
                          <SelectItem key={category} value={category}>
                            {category}
                          </SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Harga</label>
                  <Input type="number" placeholder="Harga produk" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Stok Awal</label>
                  <Input type="number" placeholder="Jumlah stok" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Harga Beli</label>
                  <Input type="number" placeholder="Harga beli" />
                </div>
              </div>
            </TabsContent>
            <TabsContent value="ai" className="space-y-4 mt-4">
              <div className="border-2 border-dashed rounded-lg p-8 text-center">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Plus className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-lg font-medium mb-2">Unggah Foto Produk</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  AI akan mengenali produk dan mengisi detail secara otomatis
                </p>
                <Button>Pilih Foto</Button>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setShowAddProductDialog(false)}
            >
              Batal
            </Button>
            <Button>Simpan Produk</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ProductManagement;
