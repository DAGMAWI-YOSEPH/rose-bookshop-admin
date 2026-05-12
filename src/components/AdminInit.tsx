"use client";

import { useEffect } from "react";
import { useAdminStore } from "@/store/admin";

export default function AdminInit() {
  const loadData = useAdminStore((s) => s.loadData);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return null;
}
