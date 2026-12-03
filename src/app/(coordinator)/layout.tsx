import { CoordinatorNavbar } from "@/components/layout/CoordinatorNavbar";
import { Footer } from "@/components/layout/Footer";

export default function CoordinatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <CoordinatorNavbar />
      <main className="flex-grow flex flex-col">{children}</main>
      <Footer />
    </>
  );
}
