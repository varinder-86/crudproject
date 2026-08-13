const express=require('express');
const mongoose=require('mongoose');
const app=express();
const port=3000;
const Contact=require('./models/crud.js');


mongoose.connect('mongodb://127.0.0.1:27017/cruddb').then(() => {
  console.log('Connected to MongoDB');
}   ).catch((error) => {
  console.error('Error connecting to MongoDB:', error);
}); 



//MIDDLEWARE
app.set('view engine','ejs')
app.use(express.urlencoded({extended:true}));

//routing
app.get('/', async (req, res) => {
    const contacts = await Contact.find();
    res.render('home', { contacts });
});

app.get('/show-contact/:id', async (req, res) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id });
    res.render('show-contact', { contact });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).send('Internal Server Error');
  }
});

app.get('/add-contact', async (req, res) => {

   res.render('add-contact');
});

app.post('/add-contact', async (req, res) => {
  await Contact.create(req.body);
  res.redirect('/');
});


app.get('/update-contact/:id', async (req, res) => {
    const contact = await Contact.findOne({ _id: req.params.id });
    res.render('update-contact', { contact });

  //res.render('update-contact');
}); 
app.post('/update-contact', async (req, res) => {
    const { id, name, email, phone } = req.body;
    await Contact.findByIdAndUpdate(id, { name, email, phone });
    res.redirect('/');
 //res.render('update-contact');
});
app.get('/delete-contact/:id', async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/');
});


app.listen(3002, () => {
  console.log(`Server is running on http://localhost:3002`);
}); 
