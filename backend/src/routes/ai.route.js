const express=require('express');
const aiController = require('../controller/ai.controller');

const app=express();

const router=express.Router();

// inside material of route is called controleer
// we made a specific folder for controoller in routes we only write routes

router.post('/get_review',aiController.getReview)

module.exports=router