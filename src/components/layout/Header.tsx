import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold">🇰🇷</span>
            <span className="text-xl font-bold">K-Nomad</span>
          </Link>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-2">
            <Button variant="ghost">로그인</Button>
            <Button>회원가입</Button>
          </div>
        </div>
      </div>
    </header>
  );
}
