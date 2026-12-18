import "../globals.css";
import { RootShell, rootMetadata } from "@/views/root";

export { viewport } from "@/views/root";
export const metadata = rootMetadata("kk");

export default function Layout({ children }: { children: React.ReactNode }) {
  return <RootShell lang="kk">{children}</RootShell>;
}
