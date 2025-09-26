// gymApp/src/components/Header.tsx
import { Dumbbell, Menu } from "lucide-react";
import { NavLink, Link } from "react-router-dom";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";

const HeaderBar = () => {
  return (
    <header className="flex justify-between items-center sticky gap-5 top-0 w-full h-16 shadow-xl bg-white z-10 px-4 sm:px-5 md:px-20 lg:px-35">
      {/* Icon & Logo */}
      <Link to="/">
        <div className="max-w-sm flex items-center shrink-0 gap-2">
          <Dumbbell className="h-10 w-10 bg-orange-600 p-1 rounded-md text-white" />
          <div>
            <h1 className="font-bold xl:text-xl">FitTrack Pro</h1>
            <p className="text-sm">MemberShip Management</p>
          </div>
        </div>
      </Link>

      {/* NavBar */}
      <nav className="md:flex hidden gap-1">
        {[
          { to: "/dashboard", label: "Dashboard" },
          { to: "/members", label: "Members" },
          { to: "/reminders", label: "Reminders" },
          { to: "/settings", label: "Settings" },
        ].map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive
                ? "bg-orange-100 px-5 py-2 rounded-lg border border-orange-200"
                : "px-5 py-2 rounded-lg border border-transparent transition-all hover:bg-gray-200 duration-300"
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      {/*mobile burger menu */}
      <div className="md:hidden">
        {/* Sheet from ShadCn */}
        <Sheet>
          <SheetTrigger asChild>
            <button className="p-2 rounded-lg transition-all hover:bg-gray-200 duration-300">
              <Menu className="cursor-pointer" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-60 p-4">
            <SheetHeader>
              <SheetTitle className="text-center font-bold text-2xl">
                FitTrack Pro
              </SheetTitle>
              <SheetDescription className="text-center">
                Take back your capacity
              </SheetDescription>
            </SheetHeader>

            {/* Navbar in sheet slidebar */}
            <nav className="flex flex-col items-center text-center gap-4 p-4">
              {[
                { to: "/dashboard", label: "Dashboard" },
                { to: "/members", label: "Members" },
                { to: "/reminders", label: "Reminders" },
                { to: "/settings", label: "Settings" },
              ].map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    isActive
                      ? "bg-orange-100 w-full px-5 py-2 rounded-lg border border-orange-200"
                      : "px-5 py-2 w-full rounded-lg border border-transparent transition-all hover:bg-gray-200 duration-300"
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};

export default HeaderBar;
