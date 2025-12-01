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
} from "../../components/ui/card";

async function FetchNotes() {
  let notes_raw_data = await fetch(`${process.env.API_URL}/view_notes`);
  let notes = await notes_raw_data.json();
  return await notes;
}

async function ResultNotes() {

  const notes = await FetchNotes();
  const data = Object.entries(notes);
  if (String(data).length != 0) {
    return (
      <div>
        {data.map(([id, data]) => (
          <div
            key={id}
            className="p-3 w-full m-4 bg-background text-foreground flex flex-col gap-3 text-center font-bold italic"
          >
            <p>{(data as TodoItem).todo}</p>
          </div>
        ))}
      </div>
    );
  } else {
    return(
      <p>NOthing!</p>
    );
  }
}

export default async function Page() {
  return (
    <Card className="h-[80vh] mt-3 w-full flex flex-col justify-center">
      <CardHeader className="text-center gap-3">
        <CardTitle className="text-2xl font-bold">Saved Notes</CardTitle>
        <CardDescription>All currently saved notes</CardDescription>
      </CardHeader>
      <CardContent className="w-full flex flex-col justify-center items-center gap-4">
        {ResultNotes()}
      </CardContent>
    </Card>
  );
}
