import { products } from "./data.js"
import express from "express"
import cors from "cors"
const PORT = 5000
const app = express()

app.use(express.json())
app.use(cors())

// 1. get all products 
app.get("/getAll", (req, res) => {
    res.status(200).send(products);
})

//output :- http://localhost:5000/getAll

// 2. post a product 
app.post("/post", (req, res) => {
    const body = req.body;
    let obj = {
        id : products.length + 1,
        ...body
    };
    if(obj.name == undefined || obj.price == undefined || obj.quantity == undefined || obj.name == "") {
        res.status(404).send("Data incomplete");
    }else {
        products.push(obj);
        res.status(201).send(obj);
    }
})

//output :- http://localhost:5000/post

// 3. delete a product 
app.delete("/delete/:id", (req, res) => {
    const id = Number(req.params.id);
    let found = false;
    let index = -1;
    for(let i=0; i<products.length;i++) {
        if(products[i].id == id) {
            found = true;
            index = i;
            break;
        }
    } 

    if(index == -1)
        res.status(404).send("not found with id");
    else {
        products.splice(index, 1);
        res.status(200).send("deleted");
    }
})

//output :- http://localhost:5000/delete/1

app.listen(PORT, () => {
    console.log("Server has been started...");
})