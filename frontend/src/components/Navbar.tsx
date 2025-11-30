  // Copyright (C)  2025   Ahum Maitra

  //   This program is free software: you can redistribute it and/or modify
  //   it under the terms of the GNU General Public License as published by
  //   the Free Software Foundation, either version 3 of the License, or
  //   (at your option) any later version.

  //   This program is distributed in the hope that it will be useful,
  //   but WITHOUT ANY WARRANTY; without even the implied warranty of
  //   MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
  //   GNU General Public License for more details.

  //   You should have received a copy of the GNU General Public License
  //   along with this program.  If not, see <https://www.gnu.org/licenses/>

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
