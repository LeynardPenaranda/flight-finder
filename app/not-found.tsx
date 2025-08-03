import Header from "@/components/header";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import Link from "next/link";

const NotFound = () => {
  return (
    <>
      <Header />
      <main className="max-w-5xl h-screen mx-auto  flex items-center justify-center">
        <Card className="h-[10rem]">
          <CardTitle className="text-destructive text-center px-4">
            Oops! The page you&apos;re looking for doesn&apos;t exist.
          </CardTitle>
          <CardDescription className="text-center px-4">
            It might have been moved, deleted, or the URL could be incorrect.
          </CardDescription>
          <div className="w-full flex justify-center">
            <Button asChild className="w-[80%]">
              <Link href="/">Go Back Home</Link>
            </Button>
          </div>
        </Card>
      </main>
    </>
  );
};

export default NotFound;
