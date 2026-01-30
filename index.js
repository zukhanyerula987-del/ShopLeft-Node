import express from 'express'

//creates an instance of ShopLeft
const app = express()

//ShopLeft  product routes
app.get('/products',(req,res)=>{
    res.json({products: "This is a GET product list from ShopLeft"})
})

app.patch('/products',(req,res)=>{
    res.json("This is a  route to update products");
})

app.delete('/products',(req,res)=>{
    res.json("This is a route to delete products");
})

app.post('/products',(req,res)=>{
    res.json("This is a route to add products");
})

//ShopLeft user routes
app.get('/users',(req,res)=>{
    res.json({users: "This is a user GET path from ShopLeft"})
})
app.post('/users',(req,res)=>{
    res.json("This is a route to add users");
})

app.delete('/users',(req,res)=>{
    res.json("This is a route to delete users");
})

app.listen(6060, () => {
  console.log('http://localhost:6060');
  
})