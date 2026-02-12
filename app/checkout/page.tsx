"use client"

import { use, useState } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Suspense } from "react"
import {
  ArrowLeft,
  CreditCard,
  Lock,
  CheckCircle,
  Tag,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { PublicLayout } from "@/components/public-layout"
import { courses } from "@/lib/data"

function CheckoutContent() {
  const searchParams = useSearchParams()
  const courseSlug = searchParams.get("course")
  const course = courses.find((c) => c.slug === courseSlug) || courses[0]
  const [couponCode, setCouponCode] = useState("")
  const [couponApplied, setCouponApplied] = useState(false)

  const discount = course.originalPrice - course.price
  const couponDiscount = couponApplied ? 5 : 0
  const total = course.price - couponDiscount

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="mx-auto max-w-4xl px-4 lg:px-8">
        <Link
          href={`/courses/${course.slug}`}
          className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Course
        </Link>

        <h1 className="mb-8 text-3xl font-bold text-foreground">Checkout</h1>

        <div className="flex flex-col gap-8 lg:flex-row">
          {/* Payment Form */}
          <div className="flex-1">
            <div className="rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-6 flex items-center gap-2 text-lg font-semibold text-card-foreground">
                <CreditCard className="h-5 w-5 text-primary" />
                Payment Details
              </h2>

              <div className="flex flex-col gap-4">
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    className="mt-1.5 bg-background"
                  />
                </div>

                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    className="mt-1.5 bg-background"
                  />
                </div>

                <Separator />

                <div>
                  <Label htmlFor="card">Card Number</Label>
                  <Input
                    id="card"
                    placeholder="1234 5678 9012 3456"
                    className="mt-1.5 bg-background"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      className="mt-1.5 bg-background"
                    />
                  </div>
                  <div>
                    <Label htmlFor="cvc">CVC</Label>
                    <Input
                      id="cvc"
                      placeholder="123"
                      className="mt-1.5 bg-background"
                    />
                  </div>
                </div>

                <Button size="lg" className="mt-4 w-full text-base">
                  <Lock className="mr-2 h-4 w-4" />
                  Pay ${total.toFixed(2)}
                </Button>

                <p className="text-center text-xs text-muted-foreground">
                  Your payment is secured with 256-bit SSL encryption
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-[360px] shrink-0">
            <div className="sticky top-24 rounded-2xl border bg-card p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-card-foreground">
                Order Summary
              </h2>

              <div className="flex gap-4 rounded-xl bg-muted/50 p-3">
                <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                  <span className="text-xs font-medium text-primary">
                    {course.category}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-semibold text-card-foreground line-clamp-2">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    by {course.instructor}
                  </p>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex flex-col gap-2 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Original Price</span>
                  <span className="text-muted-foreground line-through">
                    ${course.originalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Discount</span>
                  <span className="text-primary font-medium">
                    -${discount.toFixed(2)}
                  </span>
                </div>
                {couponApplied && (
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 text-muted-foreground">
                      <Tag className="h-3 w-3" />
                      Coupon
                    </span>
                    <span className="text-primary font-medium">
                      -${couponDiscount.toFixed(2)}
                    </span>
                  </div>
                )}
              </div>

              <Separator className="my-4" />

              <div className="flex items-center justify-between text-base font-bold">
                <span className="text-card-foreground">Total</span>
                <span className="text-card-foreground">${total.toFixed(2)}</span>
              </div>

              {/* Coupon */}
              <div className="mt-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    className="bg-background"
                  />
                  <Button
                    variant="outline"
                    onClick={() => {
                      if (couponCode.trim()) setCouponApplied(true)
                    }}
                    disabled={couponApplied}
                  >
                    Apply
                  </Button>
                </div>
                {couponApplied && (
                  <p className="mt-2 flex items-center gap-1 text-xs text-primary">
                    <CheckCircle className="h-3 w-3" />
                    Coupon applied successfully!
                  </p>
                )}
              </div>

              <Separator className="my-4" />

              <div className="flex flex-col gap-2 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-primary" />
                  30-day money-back guarantee
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-primary" />
                  Full lifetime access
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle className="h-3.5 w-3.5 text-primary" />
                  Certificate of completion
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function CheckoutPage() {
  return (
    <PublicLayout>
    <Suspense
      fallback={
        <div className="min-h-screen pt-24 pb-16 flex items-center justify-center">
          <p className="text-muted-foreground">Loading checkout...</p>
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
    </PublicLayout>
  )
}
