"use client";

import { useState } from "react";
import { Target, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { StatusBadge } from "@/components/rakitin/status-badge";
import { MoneyText } from "@/components/rakitin/money-text";
import { ProgressPair } from "@/components/rakitin/progress-pair";
import { EmptyState } from "@/components/rakitin/empty-state";
import { PageHeader } from "@/components/rakitin/page-header";
import { ModalShell, BottomSheet } from "@/components/rakitin/modal-shell";

export default function DevComponentsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <PageHeader
        title="Galeri Komponen Rakitin"
        description="Referensi visual komponen domain dan state (normal, hover, fokus, disabled, error)."
        action={
          <Button className="min-h-[44px] bg-primary-600 hover:bg-primary-700 text-primary-foreground">
            <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
            Aksi Utama
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Tombol &amp; State</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button className="min-h-[44px] bg-primary-600 hover:bg-primary-700 text-primary-foreground">
            Primary
          </Button>
          <Button variant="outline" className="min-h-[44px]">
            Outline
          </Button>
          <Button variant="ghost" className="min-h-[44px]">
            Ghost
          </Button>
          <Button variant="destructive" className="min-h-[44px]">
            Destructive
          </Button>
          <Button disabled className="min-h-[44px]">
            Disabled
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Input &amp; Validasi</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="input-normal">Normal</Label>
            <Input id="input-normal" placeholder="Rakit Sepeda" className="min-h-[44px]" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="input-disabled">Disabled</Label>
            <Input
              id="input-disabled"
              value="Tidak dapat diubah"
              disabled
              className="min-h-[44px]"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="input-error" className="text-danger-600">
              Error
            </Label>
            <Input
              id="input-error"
              defaultValue="Ab"
              aria-invalid="true"
              className="min-h-[44px] border-danger-600 focus-visible:ring-danger-600/25"
            />
            <p className="text-xs text-danger-600">
              Judul minimal 3 karakter.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>StatusBadge &amp; MoneyText</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              <StatusBadge status="NOT_STARTED" />
              <StatusBadge status="IN_PROGRESS" />
              <StatusBadge status="COMPLETED" />
              <StatusBadge status="ARCHIVED" />
            </div>
            <div className="flex flex-wrap gap-4 text-base">
              <MoneyText amount={4750000} />
              <MoneyText amount={3190000} variant="success" />
              <MoneyText amount={-500000} variant="danger" />
              <MoneyText amount={12400000} variant="muted" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>ProgressPair</CardTitle>
          </CardHeader>
          <CardContent>
            <ProgressPair savingsProgress={40} purchaseProgress={25} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ModalShell &amp; BottomSheet</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Button
            variant="outline"
            className="min-h-[44px]"
            onClick={() => setModalOpen(true)}
          >
            Buka ModalShell
          </Button>
          <Button
            variant="outline"
            className="min-h-[44px]"
            onClick={() => setSheetOpen(true)}
          >
            Buka BottomSheet
          </Button>
        </CardContent>
      </Card>

      <EmptyState
        icon={Target}
        title="Belum ada tujuan"
        description="Mulai dengan membuat tujuan pembelian atau proyek rakitan pertamamu."
        action={
          <Button className="min-h-[44px] bg-primary-600 hover:bg-primary-700 text-primary-foreground">
            Buat Tujuan Pertama
          </Button>
        }
      />

      <ModalShell
        open={modalOpen}
        onOpenChange={setModalOpen}
        title="Contoh ModalShell"
        description="Dialog desktop menggunakan token permukaan Rakitin."
      >
        <p className="text-sm text-text-secondary">
          Konten dialog berada di sini.
        </p>
      </ModalShell>

      <BottomSheet
        open={sheetOpen}
        onOpenChange={setSheetOpen}
        title="Contoh BottomSheet"
        description="Sheet mobile untuk aksi cepat."
      >
        <p className="text-sm text-text-secondary">
          Konten bottom sheet berada di sini.
        </p>
      </BottomSheet>
    </div>
  );
}
