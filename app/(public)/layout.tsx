import { type ReactNode } from "react";
import { PublicLayout } from "@/layouts/public";

export default function Layout({ children }: { children: ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}
