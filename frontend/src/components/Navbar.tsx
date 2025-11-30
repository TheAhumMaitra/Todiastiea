"use client";

import Link from "next/link";
import { ModeToggle } from "./mode-toggle";

export default function Navbar() {
  return (
    <nav className="w-full backdrop-blur-sm rounded-2xl sticky top-0 h-full flex justify-between items-center-safe p-2 mb-2 border-border border-4">
      <h1 className="font-extrabold text-foreground">Todiastiea</h1>
      <ul className="flex gap-4 justify-center items-center">
        <li>
          <Link
            href="/"
            className="transition-all delay-150 duration-700 ease-in-out font-bold hover:bg-card p-2 hover:p-3 hover:border hover:border-border hover:rounded-4xl"
          >
            Home
          </Link>
        </li>
        <li>
          <Link
            href="/saved-notes"
            className="transition-all delay-150 duration-700 ease-in-out font-bold hover:bg-card p-2 hover:p-3 hover:border hover:border-border hover:rounded-4xl"
          >
            Saved notes
          </Link>
        </li>

        <ModeToggle />
      </ul>
    </nav>
  );
}
