// import express from 'express'
// import fs from 'fs'

// const app = express()
// const data=fs.readFileSync("./index.html", "utf-8")
// app.get("/home",(req,res)=>{
    
//     res.send(data)
// })

// const PORT =3000
// app.listen(PORT,()=>{
//     console.log("Server is Running ...");

// })

// import express from 'express'
// import fs from 'fs'

// const app = express()
// const bookData =JSON.parse( fs.readFileSync ("./data/books.json","utf-8"))

// app.get("/api/v1/books" , (req , res)=>{
//     res.json({
//         status: "Success",
//         count: bookData.length,
//         data: {
//             book: bookData
//         }
//     })
// })

// app.get("/api/v1/books/:id" ,  (req , res)=>{
//     const id = Number(req.params.id)
//     const book = bookData.find((book) => book.id === id)

//     if (!book) {
//         return res.status(404).json({
//             status: "Fail",
//             message: "Book not found"
//         })
//     }

//     res.json({
//         status: "Success",
//         data: {
//             book
//         }
//     })
// })

// //http;//localhost:3000/api/v1/books/18

// app.listen(3000 , () =>{
//     console.log("Server is running...")
// })






import express from 'express';
import fs from 'fs';

const app = express();

const bookData = JSON.parse(
    fs.readFileSync('./books.json', 'utf8')
);

app.get('/api/v1/books', (req, res) => {
    console.log('API REQUEST RECEIVED');

    res.json({
        status: 'success',
        data: {
            books: bookData
        }
    });
});

app.listen(9000, () => {
    console.log('MY NEW SERVER IS RUNNING ON PORT 9000');
});
app.get("/api/v1/books/:id", (req, res) => {
    console.log(req.params.id);
    console.log(typeof req.params.id);
    
    //.......................
    const book = bookData.find((b) => b.id === req.params.id);
    console.log(book);

    res.json({ book: book });
});

//app.post("/", (req, res)=> {
    app.get("/api/v1/books/:id", (req, res) => {
        try{
            const book = bookData.find((book) => book.id === req.params.id);
            res.json({ book: book });
        }catch(err){
            res.status(404).json({ 
                status: 'Fail',
                message: "Data not found"
            })
        }
    });


    // app.get("/api/v1/books/:id", (req, res) => {
    //     let id= req.params.id;  // object destructing
    //     const book = bookData.find((book) => book.id === id);
    //     res.send(book);
    // }catch(err){
    //     res.status(404).json({ 
    //         status: 'Fail',
    //         message: "Data not found"
    //     })          
    // });



    // app.get("/api/v1/books/:id", (req, res) => {
    //     let id= req.params;  // object destructing
    //     const bookToUpdate = bookData.find
    //     const book = bookData.find((book) => book.id === id);
    //     res.send(book);
    // // }catch(err){
    // //     res.status(404).json({ 
    // //         status: 'Fail',
    // //         message: "Data not found"
    // //     })          
    // // });
