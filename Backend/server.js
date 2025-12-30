const express=require('express');
const cors=require('cors');
const mongoose=require('mongoose');
const app=express();
const port=5050;
app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/productsDB')
.then(()=>console.log("Mongodb connected successfully"))
.catch(err=>console.log("Mongodb Error : ",err));

const Products=mongoose.model('Products',{
    id:Number,
    code:String,
    name:String,
    category:String,
    price:Number
});


app.post('/api/products',async (req,res)=>
{
    const prod=new Products(req.body);
    await prod.save();
    res.status(201).json(prod);
});

app.get('/api/products',async (req,res)=>{
    const pro= await Products.find();
    res.json(pro);
});

app.get('/api/products/:id', async (req,res)=>{
    const prod1=await Products.findById(req.params.id);
    if(!prod1){
       return res.json({message:"Product Not Found"});
    }
    res.json(prod1);
});

app.put('/api/products/:id', async (req,res)=>{
    const prod2=await Products.findByIdAndUpdate(req.params.id,req.body,{new:true});
    if(!prod2){
       return res.json({message:"Product Not Found"});
    }
    res.json(prod2);
})

app.delete('/api/products/:id', async (req,res)=>{
    const prod3=await Products.findByIdAndDelete(req.params.id);
    if(!prod3){
       return res.json({message:"Product Not Found"});
    }
    res.json({message:"Product deleted Successfully"});
})

app.listen(port,()=>{
    console.log(`Connected to http://localhost:${port}`);
})