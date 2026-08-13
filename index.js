

const express=require('express');
const app=express();
const connectdb=require('./config/database')
const userRouter=require('./Routes/userRoutes')

//connecting to the database from config folder connectdb()

//MIDDLEWARE
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));

//routing from routes folder
app.use(userRouter)

//listening to the server from env folder
const PORT=process.env.PORT|3002
app.listen(PORT, () => {
  console.log(`Server is running on: `+ PORT);
}); 
