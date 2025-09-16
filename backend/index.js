const express = require("express")
const app = express()
const cors = require("cors")
const port = 4000

app.use(cors())
app.use(express.json())
app.get('/',async(req ,res)=>{
    res.send("Hello World")
})


const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const uri = "mongodb+srv://karthika:karthika12@cluster0.5jsdw41.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const productCollection = client.db('kfcproduct').collection("food")
    app.post('/upload',async(req,res)=>{
        const data = req.body                   
        const result = await productCollection.insertOne(data)
        res.send(result)
    })

    app.get("/getfood",async(req,res)=>{
      const food = productCollection.find()
      const result = await food.toArray()
      res.send(result)

    })

    app.get("/getfood/:id",async(req,res)=>{
      const id = req.params.id
      const filter = { _id: new ObjectId(id)}
      const result =await productCollection.findOne(filter)
      res.send(result)
    })
    app.delete("/getfood/:id",async(req,res)=>{
      const id = req.params.id
      const filter = { _id: new ObjectId(id)}
      const result = await productCollection.deleteOne(filter)
      res.send(result)
    }) 
    app.patch("/updatefood/:id",async(req,res)=>{
      const id = req.params.id
      const update = req.body
      const filter  = {_id:new ObjectId(id)}
      const updateDoc = {$set:{...update}}
      const option = {upsert:true}
      const result = await productCollection.updateOne(filter,updateDoc,option)
      res.send(result)
    })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);
app.listen(port,()=>{
    console.log(`server running on port ${port}`)
})
