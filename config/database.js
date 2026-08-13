require('dotenv').config()// new env file installed and mention ports there

const mongoose=require('mongoose');

//connection to mongodb

const connectdb=()=>{
mongoose.connect(process.env.MONGODB_URL).then(() => {
  console.log('Connected to MongoDB');
}   ).catch((error) => {
  console.error('Error connecting to MongoDB:', error);
}); 

}

module.exports=connectdb;