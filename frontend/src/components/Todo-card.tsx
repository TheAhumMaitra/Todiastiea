import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Input } from "./ui/input";
export default function TodoCard() {
  return (
    <>
      <Card className="h-[80vh] sm:mt-1 mt-5 w-full">
        <CardHeader className="text-center gap-3">
          <CardTitle>Add Todo</CardTitle>
          <CardDescription>Add Todo task entry here!</CardDescription>
        </CardHeader>
        <CardContent className="w-full h-full flex flex-col justify-center items-center">
    <Input type="text" placeholder="Enter your task" />
        </CardContent>

      </Card>
    </>
  );
}
