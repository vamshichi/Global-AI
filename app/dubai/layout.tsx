
// import Navbar from "@/components/dubai/Navbar";
import RegistrationModalProvider from "@/components/dubai/RegistrationModalProvider";

export default function DubaiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <RegistrationModalProvider>
      {/* <Navbar /> */}
      <main>{children}</main>
    </RegistrationModalProvider>
  );
}
