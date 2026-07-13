import User from "../models/_User.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const register = async(req,res)=>{

    try{

        const {name,email,password}=req.body;

        const exist=await User.findOne({email});

        if(exist){
            return res.status(400).json({
                message:"User already exists"
            });
        }

        const hashPassword=await bcrypt.hash(password,10);

        const user=await User.create({
            name,
            email,
            password:hashPassword
        });

        res.status(201).json({
            message:"Registration Successful",
            user
        });

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}

export const login=async(req,res)=>{

    try{

        const {email,password}=req.body;

        const user=await User.findOne({email});

        if(!user){

            return res.status(404).json({
                message:"User not found"
            });

        }

        const match=await bcrypt.compare(password,user.password);

        if(!match){

            return res.status(401).json({
                message:"Invalid Credentials"
            });

        }

        const token=jwt.sign(
            {id:user._id},
            process.env.JWT_SECRET,
            {expiresIn:"1d"}
        );

        res.json({
            message:"Login Successful",
            token
        });

    }
    catch(err){

        res.status(500).json({
            message:err.message
        });

    }

}