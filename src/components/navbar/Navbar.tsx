
import avatarPlaceholder from "@/assets/images/avatar_placeholder.png";
import { Search,  UserRound, UserRoundPlus , MessageCircle} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "../ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "../ui/dropdown-menu";
import getCurrentUser from "@/actions/getCurrentUser";
import UserButton from "./UserButton";

const Navbar = async () => {
  const currentUser = await getCurrentUser();

  return (
    <nav className="bg-slate-950">
      <div className="container mx-auto flex min-h-20 items-center gap-4 px-4 sm:px-6">
      <Link href="/">
          <div className="flex flex-shrink-0 items-center">
            <Image
              src="/img/pnglogoxs.fw.png"
              alt="Qep"
              width={44}
              height={44}
              className="navbar-brand w-auto"
            />

            {currentUser ? (
              <h3 className="px-3 py-6">Hola, {currentUser.name}</h3>
            ) : (
              <h3 className="px-3 py-6">FEP Movies App</h3>
            )}
          </div>
        </Link>

        <div className="ml-auto flex gap-4">
          <Link href="/search">
            <Button
              variant="ghost"
              size="icon"
              className="text-slate-400 hover:text-white"
            >
              <Search className="h-5 w-5" />
            </Button>
          </Link>

          {currentUser ? (
            <UserButton user={currentUser} />
          ) : (
            <SignInButton />
          )}
        </div>
      </div>
    </nav>
  );
};

function SignInButton() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="flex-none rounded-full size-8 inline-flex items-center justify-center hover:bg-muted transition-colors">
        <Image
          src={avatarPlaceholder}
          alt="User profile picture"
          width={50}
          height={50}
          className="aspect-square rounded-full object-cover"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent className="w-33 border border-slate-900 bg-slate-800 text-white">
        <DropdownMenuGroup>
          
          <DropdownMenuItem className="hover:bg-slate-700 hover:text-white">
            <Link href="/categories">
          Categories
            </Link>
          </DropdownMenuItem>
              <DropdownMenuItem  className="hover:bg-slate-700 hover:text-white">
            <Link href="/movies">
        Trends
            </Link>
          </DropdownMenuItem>
        
          <DropdownMenuItem  className="hover:bg-slate-700 hover:text-white">
            <Link href="/login">
        Sign In
             
            </Link>
          </DropdownMenuItem>

          <DropdownMenuItem  className="hover:bg-slate-700 hover:text-white">
            <Link href="/register">
             
              Sign Up
            </Link>
          </DropdownMenuItem>
      
      
        <DropdownMenuItem  className="hover:bg-slate-700 hover:text-white">
            <Link href="/contact">
      
              Contact
            </Link>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
      );
}
export default Navbar;