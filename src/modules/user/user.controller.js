import { Router } from "express";
// import { createCollection, profile } from "./user.service.js";
const router=Router()

router.get("/" , (req,res,next)=>{
    const result  = profile(req.query.id)
    return res.status(200).json({message:"Profile" , result})
})
// router.post("/collection/books" ,async (req,res,next)=>{
//     const result  = await createCollection(req.body)
//     return res.status(200).json({message:"Profile" , result})
// })
export default router