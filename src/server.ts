import express from "express";
const app = express();
const hostname = "localhost"
const port = process.env.PORT || 3001

app.get("/health", (_req, res)=>{
    res.status(200).json({status: "ok"})
})
app.listen(port,()=>{
     console.log(`Server listening on port ${port}`);
})