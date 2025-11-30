#   Copyright (C) 2025  Ahum Maitra

#     This program is free software: you can redistribute it and/or modify
#     it under the terms of the GNU General Public License as published by
#     the Free Software Foundation, either version 3 of the License, or
#     (at your option) any later version.

#     This program is distributed in the hope that it will be useful,
#     but WITHOUT ANY WARRANTY; without even the implied warranty of
#     MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
#     GNU General Public License for more details.

#     You should have received a copy of the GNU General Public License
#     along with this program.  If not, see <https://www.gnu.org/licenses/>

from fastapi import FastAPI, Response, status
from fastapi.responses import HTMLResponse, FileResponse

# Tiny db
from tinydb import TinyDB

app: FastAPI = FastAPI()

# tiny db database configuration
Database: TinyDB = TinyDB("todos.json")

@app.get("/",  response_class=HTMLResponse)
async def root():
    return (
    '''
    <body style="background-color: #141414;">
    <h1 style="color: green; text-align: center; padding:15rem; background-color: black;font-style: italic;">This is the root of the <span style="color: blueviolet;">Todiastiea</span>. Go to '/docs' for more info!</h1>
    <body />
    '''
    )


@app.post("/add_task")
async def add_task(task_text, response: Response):
    try:
        Database.insert({"todo": f"{task_text}"})


    except Exception as Error:
        return f"Failed to insert todo text in database - 400 . Error - {Error}", status
        response.status_code = status.HTTP_400_BAD_REQUEST

@app.get("/view_notes")
async def view_notes(response : Response):
    database_result = Database.all()

    try:
        if (lines := len(database_result)) == 0:

            return "Nothing!"
        else:
            return database_result

    except Exception as unexpted_error:
        return f"500 - {unexpted_error}"
        response.status_code = status.HTTP_500_INTERNAL_SERVER_ERROR

@app.get('/download_notes')
async def download_notes():
    return FileResponse('todos.json', filename="todos_Todiastiea.txt")

