import Header from "@/components/header";

export default function ExploreLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Header />
      <div className="w-full h-screen">
        <main>{children}</main>
      </div>
    </>
  );
}
