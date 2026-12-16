const express = require("express")
const app = express();
const port = process.env.PORT || 3001

app.get('/',(req,res)=>{
     res.send({message:"Hello Dennis "});
})

app.get('/about',(req,res)=>{
     res.send({message:" About "});
})

app.listen(port,()=>{
     console.log(`Server listening on port ${port}`);
})