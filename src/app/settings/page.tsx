"use client";

import { useState, useRef, useEffect } from "react";
import {
  Upload,
  Save,
  Phone,
  DollarSign,
  Megaphone,
  Check,
  Truck,
  QrCode,
} from "lucide-react";
import { useAdminStore } from "@/store/admin";

export default function SettingsPage() {
  const { settings, saveSettings } = useAdminStore();
  const [form, setForm] = useState(settings);
  const [saved, setSaved] = useState(false);
  const [qrPreview, setQrPreview] = useState<string>(settings.qrCodeImage || "");
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setForm(settings);
    setQrPreview(settings.qrCodeImage || "");
  }, [settings]);

  const handleQrUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const result = event.target?.result as string;
        setQrPreview(result);
        setForm((f) => ({ ...f, qrCodeImage: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    saveSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground">
            Configure your store settings and payment
          </p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-6 py-2.5 bg-rose hover:bg-rose-dark text-primary-foreground font-medium rounded-xl transition-colors"
        >
          {saved ? <Check size={18} /> : <Save size={18} />}
          {saved ? "Saved!" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <QrCode size={20} className="text-rose" />
            Telebirr QR Code
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Upload your Telebirr QR code image. This will be shown to
            customers during checkout.
          </p>

          <div
            onClick={() => fileRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors mb-4 ${
              qrPreview
                ? "border-success bg-green-50 dark:bg-green-900/10"
                : "border-border hover:border-rose"
            }`}
          >
            {qrPreview ? (
              <div className="space-y-3">
                <img
                  src={qrPreview}
                  alt="Telebirr QR Code"
                  className="max-w-[200px] mx-auto rounded-lg"
                />
                <p className="text-xs text-muted-foreground">
                  Click to change
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload
                  size={32}
                  className="text-muted-foreground mx-auto"
                />
                <p className="text-sm text-foreground">
                  Click to upload QR code
                </p>
                <p className="text-xs text-muted-foreground">
                  PNG or JPG, recommended 300x300px
                </p>
              </div>
            )}
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              onChange={handleQrUpload}
              className="hidden"
            />
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">
                Account Name
              </label>
              <input
                type="text"
                value={form.telebirrName}
                onChange={(e) =>
                  setForm({ ...form, telebirrName: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">
                Phone Number
              </label>
              <input
                type="text"
                value={form.telebirrPhone}
                onChange={(e) =>
                  setForm({ ...form, telebirrPhone: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
              />
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Truck size={20} className="text-rose" />
              Shipping Settings
            </h2>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Shipping Fee (Br)
                </label>
                <input
                  type="number"
                  value={form.shippingFee}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      shippingFee: Number(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1 block">
                  Free Shipping Threshold (Br)
                </label>
                <input
                  type="number"
                  value={form.freeShippingThreshold}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      freeShippingThreshold: Number(e.target.value),
                    })
                  }
                  className="w-full px-4 py-2.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
                />
                <p className="text-xs text-muted-foreground mt-1">
                  Orders above this amount get free shipping
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <Megaphone size={20} className="text-rose" />
              Announcement Bar
            </h2>
            <div>
              <label className="text-sm font-medium text-foreground mb-1 block">
                Banner Message
              </label>
              <input
                type="text"
                value={form.announcementBar}
                onChange={(e) =>
                  setForm({ ...form, announcementBar: e.target.value })
                }
                className="w-full px-4 py-2.5 bg-muted rounded-xl text-foreground focus:outline-none focus:ring-2 focus:ring-rose"
              />
              <p className="text-xs text-muted-foreground mt-1">
                This message appears at the top of the storefront
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
