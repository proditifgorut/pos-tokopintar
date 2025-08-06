import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Search,
  Scan,
  Plus,
  Minus,
  ShoppingCart,
  CreditCard,
  QrCode,
  Banknote,
  X,
  User,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image?: string;
}

interface CartItem extends Product {
  quantity: number;
}

const CashierInterface = () => {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<string>("cash");
  const [cashReceived, setCashReceived] = useState<string>("");
  const [showScannerDialog, setShowScannerDialog] = useState<boolean>(false);

  // Mock product data
  const products: Product[] = [
    {
      id: "1",
      name: "Indomie Goreng",
      price: 3500,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=200&q=80",
    },
    {
      id: "2",
      name: "Aqua 600ml",
      price: 4000,
      category: "drinks",
      image:
        "https://images.unsplash.com/photo-1616118132534-381148898bb4?w=200&q=80",
    },
    {
      id: "3",
      name: "Teh Botol",
      price: 5000,
      category: "drinks",
      image:
        "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?w=200&q=80",
    },
    {
      id: "4",
      name: "Oreo",
      price: 10000,
      category: "snacks",
      image:
        "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&q=80",
    },
    {
      id: "5",
      name: "Sabun Mandi",
      price: 5500,
      category: "toiletries",
      image:
        "https://images.unsplash.com/photo-1584305574647-0cc949a2bb9f?w=200&q=80",
    },
    {
      id: "6",
      name: "Sampo Sachet",
      price: 1500,
      category: "toiletries",
      image:
        "https://images.unsplash.com/photo-1626766632648-f5e0c1f78321?w=200&q=80",
    },
    {
      id: "7",
      name: "Roti Tawar",
      price: 15000,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=200&q=80",
    },
    {
      id: "8",
      name: "Susu Ultra",
      price: 6000,
      category: "drinks",
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&q=80",
    },
    {
      id: "9",
      name: "Pulpen",
      price: 3000,
      category: "stationery",
      image:
        "https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=200&q=80",
    },
    {
      id: "10",
      name: "Buku Tulis",
      price: 5000,
      category: "stationery",
      image:
        "https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=200&q=80",
    },
    {
      id: "11",
      name: "Kopi Sachet",
      price: 2000,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=200&q=80",
    },
    {
      id: "12",
      name: "Gula 1kg",
      price: 15000,
      category: "food",
      image:
        "https://images.unsplash.com/photo-1621374419357-62d5278d213a?w=200&q=80",
    },
  ];

  // Categories derived from products
  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  // Filter products based on active category and search query
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === "all" || product.category === activeCategory;
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Add product to cart
  const addToCart = (product: Product) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Remove product from cart
  const removeFromCart = (productId: string) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
      } else {
        return prevCart.filter((item) => item.id !== productId);
      }
    });
  };

  // Delete product from cart
  const deleteFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Calculate subtotal
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  // Calculate tax (10%)
  const tax = subtotal * 0.1;

  // Calculate total
  const total = subtotal + tax;

  // Calculate change
  const change =
    parseFloat(cashReceived) - total > 0 ? parseFloat(cashReceived) - total : 0;

  // Format currency to IDR
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(amount);
  };

  // Handle barcode scanning
  const handleScan = () => {
    setShowScannerDialog(true);
    // In a real app, this would activate the camera and scan a barcode
  };

  // Handle quick product creation
  const handleQuickProduct = () => {
    // In a real app, this would open a dialog to create a quick product
    console.log("Create quick product");
  };

  // Handle checkout
  const handleCheckout = () => {
    // In a real app, this would process the payment and create a receipt
    console.log("Checkout with", paymentMethod);
    console.log("Cart items:", cart);
    console.log("Total:", total);

    // Reset cart and payment info after successful checkout
    setCart([]);
    setPaymentMethod("cash");
    setCashReceived("");
  };

  return (
    <div className="flex h-full bg-background">
      {/* Left Panel - Product Selection */}
      <div className="w-2/3 p-4 border-r">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Kasir</h2>
          <div className="flex space-x-2">
            <div className="relative w-64">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Cari produk..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="icon" onClick={handleScan}>
              <Scan className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleQuickProduct}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <ScrollArea className="h-16 whitespace-nowrap rounded-md border">
          <div className="flex p-2 space-x-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeCategory === category ? "default" : "outline"}
                onClick={() => setActiveCategory(category)}
                className="capitalize"
              >
                {category}
              </Button>
            ))}
          </div>
        </ScrollArea>

        <div
          className="grid grid-cols-3 gap-4 mt-4 overflow-y-auto"
          style={{ maxHeight: "calc(100vh - 200px)" }}
        >
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="cursor-pointer hover:bg-accent/10"
              onClick={() => addToCart(product)}
            >
              <CardContent className="p-4 flex flex-col items-center">
                <div className="w-full h-32 mb-2 overflow-hidden rounded-md">
                  <img
                    src={
                      product.image ||
                      `https://api.dicebear.com/7.x/avataaars/svg?seed=${product.id}`
                    }
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-medium text-center">{product.name}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {formatCurrency(product.price)}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Right Panel - Cart and Checkout */}
      <div className="w-1/3 p-4 flex flex-col">
        <Card className="flex-1 flex flex-col">
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle className="flex items-center">
                <ShoppingCart className="mr-2 h-5 w-5" />
                Keranjang
              </CardTitle>
              <Badge variant="outline">{cart.length} item</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex-1 flex flex-col">
            <ScrollArea className="flex-1 -mx-2 px-2">
              {cart.length > 0 ? (
                <div className="space-y-3">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-2 border rounded-md"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-10 h-10 overflow-hidden rounded-md">
                          <img
                            src={
                              item.image ||
                              `https://api.dicebear.com/7.x/avataaars/svg?seed=${item.id}`
                            }
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {formatCurrency(item.price)}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => removeFromCart(item.id)}
                        >
                          <Minus className="h-3 w-3" />
                        </Button>
                        <span>{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => addToCart(item)}
                        >
                          <Plus className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => deleteFromCart(item.id)}
                        >
                          <X className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-40 text-muted-foreground">
                  <ShoppingCart className="h-10 w-10 mb-2" />
                  <p>Keranjang kosong</p>
                </div>
              )}
            </ScrollArea>

            <div className="mt-4 space-y-2">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Pajak (10%)</span>
                <span>{formatCurrency(tax)}</span>
              </div>
              <Separator />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>

            <div className="mt-4">
              <Tabs defaultValue="cash" onValueChange={setPaymentMethod}>
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="cash">
                    <Banknote className="h-4 w-4 mr-2" />
                    Tunai
                  </TabsTrigger>
                  <TabsTrigger value="qris">
                    <QrCode className="h-4 w-4 mr-2" />
                    QRIS
                  </TabsTrigger>
                  <TabsTrigger value="credit">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Utang
                  </TabsTrigger>
                </TabsList>
                <TabsContent value="cash" className="space-y-4 mt-2">
                  <div>
                    <label className="text-sm font-medium">
                      Jumlah Diterima
                    </label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={cashReceived}
                      onChange={(e) => setCashReceived(e.target.value)}
                    />
                  </div>
                  {parseFloat(cashReceived) > 0 && (
                    <div className="flex justify-between font-medium">
                      <span>Kembalian</span>
                      <span>{formatCurrency(change)}</span>
                    </div>
                  )}
                </TabsContent>
                <TabsContent
                  value="qris"
                  className="flex flex-col items-center justify-center mt-2"
                >
                  <div className="border p-4 rounded-md bg-white">
                    <img
                      src="https://images.unsplash.com/photo-1598978554684-11fa5ad1c25d?w=300&q=80"
                      alt="QRIS Code"
                      className="w-40 h-40 object-cover"
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Scan untuk membayar {formatCurrency(total)}
                  </p>
                </TabsContent>
                <TabsContent value="credit" className="space-y-4 mt-2">
                  <div className="flex items-center space-x-2">
                    <User className="h-4 w-4" />
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih pelanggan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new">+ Pelanggan Baru</SelectItem>
                        <SelectItem value="1">Budi Santoso</SelectItem>
                        <SelectItem value="2">Siti Rahayu</SelectItem>
                        <SelectItem value="3">Ahmad Hidayat</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm font-medium">
                      Tanggal Jatuh Tempo
                    </label>
                    <Input type="date" />
                  </div>
                </TabsContent>
              </Tabs>
            </div>

            <Button
              className="w-full mt-4"
              size="lg"
              disabled={
                cart.length === 0 ||
                (paymentMethod === "cash" && parseFloat(cashReceived) < total)
              }
              onClick={handleCheckout}
            >
              Selesaikan Transaksi
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Barcode Scanner Dialog */}
      <Dialog open={showScannerDialog} onOpenChange={setShowScannerDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Scan Barcode</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center p-4">
            <div className="border-2 border-dashed border-gray-300 rounded-md p-8 w-full h-64 flex items-center justify-center bg-muted/50">
              <p className="text-muted-foreground">Kamera akan aktif di sini</p>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Arahkan kamera ke barcode produk
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default CashierInterface;
