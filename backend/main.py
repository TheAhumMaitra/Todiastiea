from fastapi import FastAPI
from typing import Dict


app : FastAPI = FastAPI
fake_items_db : list[Dict(str)] = [{"item_name": "Foo"}, {"item_name": "Bar"}, {"item_name": "Baz"}]

@app.get("/")
def root():
    return {"message" : "This is the root of the Todiastiea. Go to '/docs' for more info!"}


@app.get("/items/")
async def read_items(index : int):
    return fake_items_db[index : index]
