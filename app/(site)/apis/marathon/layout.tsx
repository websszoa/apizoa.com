import PageMarathon from "@/components/page/page-marathon";
import PageMarathonNav from "@/components/page/page-marathon-nav";

export default function MarathonLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <PageMarathon />
      <PageMarathonNav />
      {children}
    </>
  );
}
