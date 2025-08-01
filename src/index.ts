import experss from "express";
import dotenv from 'dotenv';
import{router as MainRoute}from './routers/mainRoute'
dotenv.config();
const port = process.env.PORT || 3000;

const app= experss();
app.use("/", (req,_,next)=>{
    console.log(req.url)
    next()
})

app.use("/",MainRoute)

app.listen(3000,()=>{
    console.log(`app runs on port ${port}` )
})


