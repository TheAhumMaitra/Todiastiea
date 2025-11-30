from fastapi import FastAPI, Response, status
from fastapi.responses import HTMLResponse, FileResponse

# Tiny db
from tinydb import TinyDB

app: FastAPI = FastAPI()

# tiny db database configuration
Database: TinyDB = TinyDB("todos.json")

@app.get("/")
async def root():
    return {
        "message": "This is the root of the Todiastiea. Go to '/docs' for more info!"
    }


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

