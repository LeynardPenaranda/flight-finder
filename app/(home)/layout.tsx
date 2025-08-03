import Header from "@/components/header";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="w-full">
      <Header />
      <main className="max-w-4xl mx-auto h-screen ">{children}</main>
    </div>
  );
}
