
const aiService=require("../services/ai.service")



module.exports.getReview=async (req,res)=>{

    //const prompt=req.query.prompt; -->for get req
    const code=req.body.code; // for post req and we have to use middleware
    
    if(!code){
        return res.status(400).send("prompt is required")
    }

    const resp=await aiService(code);
    res.send(resp);
}