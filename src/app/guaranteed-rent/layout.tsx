import { StatusNotice } from "@/components/guaranteed-rent/StatusNotice";

export default function GuaranteedRentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <StatusNotice />
      {children}
    </>
  );
}
