"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import emailjs from "@emailjs/browser";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FadeIn } from "@/components/fade-in";
import { OrderConfirmation } from "@/components/order-confirmation";
import type { OrderFormData } from "@/types";

const orderSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z
    .string()
    .min(10, "Enter a valid phone number")
    .regex(/^[0-9+\-\s]+$/, "Digits only, please"),
  city: z.string().min(2, "Please enter your city"),
  address: z.string().min(10, "Please share your complete address"),
  paymentType: z.enum(["cod", "advance"], {
    required_error: "Please choose a payment option",
  }),
  size: z.enum(["500g", "1000g", "3kg+"], {
    required_error: "Please select a size",
  }),
  quantity: z.coerce.number().min(1, "At least 1").max(100, "Max 100 per order"),
});

// Require at least 3 (kg) when choosing bulk `3kg+` option
const orderSchemaWithBulk = orderSchema.superRefine((data, ctx) => {
  if (data.size === "3kg+" && data.quantity < 3) {
    ctx.addIssue({
      code: z.ZodIssueCode.custom,
      message: "Bulk orders require at least 3 kg",
    });
  }
});

type OrderSchema = z.infer<typeof orderSchema>;

/**
 * This form is intentionally decoupled from any backend.
 * On submit it currently only logs the payload and shows a toast.
 * Swap out `onSubmit` to POST to EmailJS or any email service later —
 * everything else (validation, UI, state) can stay as-is.
 */
export function OrderForm() {
  const [submitting, setSubmitting] = useState(false);
  const [confirmationOpen, setConfirmationOpen] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    watch,
    formState: { errors },
  } = useForm<OrderSchema>({
    resolver: zodResolver(orderSchemaWithBulk),
    defaultValues: { paymentType: "cod", size: "1000g", quantity: 1 },
  });
  const sizeValue = watch("size");
  const quantityValue = Number(watch("quantity") ?? 1);

  async function onSubmit(data: OrderFormData) {
    setSubmitting(true);
    try {
      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS is not configured. Set NEXT_PUBLIC_EMAILJS_* env vars.");
      }

      const unitPrice = data.size === "500g" ? 1999 : data.size === "1000g" ? 3999 : 3500;
      const total = unitPrice * data.quantity;

      const templateParams = {
        name: data.name,
        phone: data.phone,
        city: data.city,
        address: data.address,
        paymentType: data.paymentType,
        size: data.size,
        quantity: data.quantity,
        total,
      };

      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      toast.success("Order received!", {
        description: `Thank you, ${data.name}. We'll call you shortly to confirm.`,
      });
      reset();
      setConfirmationOpen(true);
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="order" className="bg-background py-24 md:py-32">
      <div className="container container-px max-w-2xl">
        <FadeIn className="text-center mb-12">
          <p className="eyebrow mb-4 justify-center flex">Place Your Order</p>
          <h2 className="text-4xl md:text-5xl mb-4 text-balance">
            Bring Home The Gold
          </h2>
          <p className="text-muted">
            Fill in your details and we&apos;ll reach out to confirm your
            order.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-2xl bg-surface border border-border shadow-soft p-7 md:p-10 space-y-6"
            noValidate
          >
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Ayesha Malik" {...register("name")} />
                {errors.name && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.name.message}</p>
                )}
              </div>

              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  placeholder="03XX-XXXXXXX"
                  {...register("phone")}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600 mt-1.5">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" placeholder="Lahore" {...register("city")} />
              {errors.city && (
                <p className="text-xs text-red-600 mt-1.5">{errors.city.message}</p>
              )}
            </div>

            <div>
              <Label htmlFor="address">Complete Address</Label>
              <Textarea
                id="address"
                placeholder="House #, Street, Area, Landmark"
                {...register("address")}
              />
              {errors.address && (
                <p className="text-xs text-red-600 mt-1.5">
                  {errors.address.message}
                </p>
              )}
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label>Payment Option</Label>
                <Controller
                  control={control}
                  name="paymentType"
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-3">
                      {[
                        { value: "cod", label: "Cash on Delivery" },
                        { value: "advance", label: "Advance Payment" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                            field.value === option.value
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-surface text-ink"
                          }`}
                          onClick={() => field.onChange(option.value)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
                {errors.paymentType && (
                  <p className="text-xs text-red-600 mt-1.5">
                    {errors.paymentType.message}
                  </p>
                )}
              </div>

              <div>
                <Label>Product Size</Label>
                <Controller
                  control={control}
                  name="size"
                  render={({ field }) => (
                    <div className="flex flex-wrap gap-3">
                      {[
                        { value: "500g", label: "500g" },
                        { value: "1000g", label: "1kg" },
                        { value: "3kg+", label: "3kg+" },
                      ].map((option) => (
                        <button
                          key={option.value}
                          type="button"
                          className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                            field.value === option.value
                              ? "border-primary bg-primary text-white"
                              : "border-border bg-surface text-ink"
                          }`}
                          onClick={() => field.onChange(option.value)}
                        >
                          {option.label}
                        </button>
                      ))}
                    </div>
                  )}
                />
                {errors.size && (
                  <p className="text-xs text-red-600 mt-1.5">
                    {errors.size.message}
                  </p>
                )}
              </div>

              <div>
                <Label>Quantity</Label>
                <Controller
                  control={control}
                  name="quantity"
                  render={({ field }) => (
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink"
                        onClick={() => field.onChange(Math.max(field.value - 1, sizeValue === "3kg+" ? 3 : 1))}
                      >
                        -
                      </button>
                      <span className="min-w-[3rem] text-center text-lg font-semibold">{field.value}</span>
                      <button
                        type="button"
                        className="rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-ink"
                        onClick={() => field.onChange(Math.min(field.value + 1, 100))}
                      >
                        +
                      </button>
                    </div>
                  )}
                />
                {errors.quantity && (
                  <p className="text-xs text-red-600 mt-1.5">
                    {errors.quantity.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-3 text-sm text-muted">
              {(() => {
                const unitPrice = sizeValue === "500g" ? 1999 : sizeValue === "1000g" ? 3999 : 3500;
                const unitLabel = sizeValue === "500g" ? "per 500g" : "per kg";
                const total = unitPrice * quantityValue;
                return (
                  <div>
                    <div>Price: <strong>₨ {unitPrice.toLocaleString()}</strong> <span className="text-muted">{unitLabel}</span></div>
                    <div>Total: <strong>₨ {total.toLocaleString()}</strong></div>
                    <div>Payment: <strong>{watch("paymentType") === "cod" ? "Cash on Delivery" : "Advance Payment"}</strong></div>
                  </div>
                );
              })()}
            </div>

            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={submitting}
              className="w-full"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Placing Order...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Place Order
                </>
              )}
            </Button>
          </form>
          <OrderConfirmation
            open={confirmationOpen}
            onClose={() => setConfirmationOpen(false)}
          />
        </FadeIn>
      </div>
    </section>
  );
}
