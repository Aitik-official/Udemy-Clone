"use client"

import { useState } from "react"
import { Plus, Ticket, Copy } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select"
import { coupons } from "@/lib/admin-data"

const statusStyles: Record<string, string> = {
  Active: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Expired: "bg-slate-100 text-slate-600 border-slate-200",
  Disabled: "bg-red-50 text-red-700 border-red-200",
}

export default function CouponsPage() {
  const [open, setOpen] = useState(false)

  return (
    <div className="flex flex-col gap-6 animate-fade-up">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Coupons</h1>
          <p className="text-sm text-muted-foreground">Create and manage discount codes</p>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 rounded-xl">
              <Plus className="h-4 w-4" />
              Create Coupon
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-2xl">
            <DialogHeader>
              <DialogTitle>Create Coupon</DialogTitle>
              <DialogDescription>Generate a new discount code for students.</DialogDescription>
            </DialogHeader>
            <div className="flex flex-col gap-4 py-4">
              <div>
                <Label htmlFor="code">Coupon Code</Label>
                <Input id="code" placeholder="e.g. SUMMER25" className="mt-1.5 font-mono uppercase" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="discount">Discount</Label>
                  <Input id="discount" type="number" placeholder="25" className="mt-1.5" />
                </div>
                <div>
                  <Label>Type</Label>
                  <Select defaultValue="percentage">
                    <SelectTrigger className="mt-1.5">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="percentage">Percentage (%)</SelectItem>
                      <SelectItem value="fixed">Fixed ($)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="limit">Usage Limit</Label>
                  <Input id="limit" type="number" placeholder="1000" className="mt-1.5" />
                </div>
                <div>
                  <Label htmlFor="expiry">Expiry Date</Label>
                  <Input id="expiry" type="date" className="mt-1.5" />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setOpen(false)} className="rounded-xl">Cancel</Button>
              <Button onClick={() => setOpen(false)} className="rounded-xl">Create Coupon</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {coupons.map((coupon) => (
          <Card key={coupon.id} className="group border shadow-sm rounded-2xl hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent">
                    <Ticket className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-mono font-bold text-foreground">{coupon.code}</p>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <Copy className="h-3 w-3 text-muted-foreground" />
                      </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {coupon.discount}{coupon.type === "percentage" ? "%" : "$"} off
                    </p>
                  </div>
                </div>
                <Badge variant="outline" className={`text-xs font-medium ${statusStyles[coupon.status]}`}>
                  {coupon.status}
                </Badge>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Usage</span>
                  <span className="font-medium text-foreground">
                    {coupon.usageCount} / {coupon.usageLimit}
                  </span>
                </div>
                <Progress value={(coupon.usageCount / coupon.usageLimit) * 100} className="h-1.5" />
              </div>

              <p className="mt-3 text-xs text-muted-foreground">
                Expires: {new Date(coupon.expiryDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
