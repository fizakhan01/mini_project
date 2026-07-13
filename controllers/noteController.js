import Note from "../models/Note.js";

export const createNote=async(req,res)=>{

    const {title,content}=req.body;

    const note=await Note.create({

        title,
        content,
        user:req.user.id

    });

    res.status(201).json(note);

}

import Note from "../models/Note.js";

export const createNote=async(req,res)=>{

    const {title,content}=req.body;

    const note=await Note.create({

        title,
        content,
        user:req.user.id

    });

    res.status(201).json(note);

}


export const getNotes=async(req,res)=>{

    const notes=await Note.find({

        user:req.user.id

    });

    res.json(notes);

}

export const updateNote=async(req,res)=>{

    const note=await Note.findOne({

        _id:req.params.id,
        user:req.user.id

    });

    if(!note){

        return res.status(404).json({
            message:"Note not found"
        });

    }

    note.title=req.body.title || note.title;
    note.content=req.body.content || note.content;

    await note.save();

    res.json(note);

}

export const deleteNote=async(req,res)=>{

    const note=await Note.findOne({

        _id:req.params.id,
        user:req.user.id

    });

    if(!note){

        return res.status(404).json({
            message:"Note not found"
        });

    }

    await note.deleteOne();

    res.json({
        message:"Note Deleted"
    });

}