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

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "./ui/input";
import { Button } from "./ui/button";
export default function TodoCard() {
  return (
    <>
      <Card className="h-[80vh] mt-3 w-full flex flex-col justify-center">
        <CardHeader className="text-center gap-3">
          <CardTitle className="text-2xl font-bold">Add Todo</CardTitle>
          <CardDescription>Add Todo task entry here!</CardDescription>
        </CardHeader>
        <CardContent className="w-full flex flex-col items-center gap-4">
          <Input type="text" placeholder="Enter your task" />
          <Button className="cursor-pointer" variant={"outline"}>Add Task</Button>
        </CardContent>
      </Card>

    </>
  );
}
