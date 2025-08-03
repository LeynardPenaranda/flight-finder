import { User } from "lucide-react";
import ModeToggle from "./mode-toggle/mode-toggle";
import Image from "next/image";
import Link from "next/link";

const Header = () => {
  return (
    <header className="w-full h-[4rem] border-b border-gray-200 flex items-center justify-between z-40">
      <div>
        <Link href="/">
          <Image
            src="/images/google.png"
            alt="google-logo"
            width={100}
            height={100}
            className="ml-5"
          />
        </Link>
      </div>
      <div className="flex gap-5 items-center w-1xl bg-background  mr-5">
        <ModeToggle />
        <div>
          <User />
        </div>
      </div>
    </header>
  );
};

export default Header;
