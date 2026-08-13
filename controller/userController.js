//export from index.js
const Contact=require('../models/crud.js');  //double .. beacause file is in another folder 



const displayAllData= async (req, res) => {
    const contacts = await Contact.find();
    res.render('home', { contacts });
}


const displaySingleData=async (req, res) => {
  try {
    const contact = await Contact.findOne({ _id: req.params.id });
    res.render('show-contact', { contact });
  } catch (error) {
    console.error('Error fetching contact:', error);
    res.status(500).send('Internal Server Error');
  }
}


const getDataForInsert= async (req, res) => {

   res.render('add-contact');
}

const postData=async (req, res) => {
  await Contact.create(req.body);
  res.redirect('/');
}

const updateDataById =async (req, res) => {
    const contact = await Contact.findOne({ _id: req.params.id });
    res.render('update-contact', { contact });

  //res.render('update-contact');
}

const postUpdatedData=async (req, res) => {
    const { id, name, email, phone } = req.body;
    await Contact.findByIdAndUpdate(id, { name, email, phone });
    res.redirect('/');
 //res.render('update-contact');
}


const deleteDataById=async (req, res) => {
    await Contact.findByIdAndDelete(req.params.id);
    res.redirect('/');
}


module.exports={
displayAllData,
displaySingleData,
getDataForInsert,
postData,
updateDataById,
postUpdatedData,
deleteDataById
}