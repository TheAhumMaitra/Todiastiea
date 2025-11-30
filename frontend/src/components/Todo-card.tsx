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
