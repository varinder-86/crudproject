
const express=require('express');
const router=express.Router()
const userControll=require('../controller/userController')

//routing
router.get('/', userControll.displayAllData);

router.get('/show-contact/:id', userControll.displaySingleData);

router.get('/add-contact', userControll.getDataForInsert);

router.post('/add-contact', userControll.postData);


router.get('/update-contact/:id', userControll.updateDataById); 

router.post('/update-contact', userControll.postUpdatedData);
router.get('/delete-contact/:id', userControll.deleteDataById);

module.exports=router
