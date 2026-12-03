import { StudentNavbar } from "@/components/layout/StudentNavbar";
import { Footer } from "@/components/layout/Footer";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <StudentNavbar />
      <main className="flex-grow flex flex-col">{children}</main>
      <Footer />
    </>
  );
}
