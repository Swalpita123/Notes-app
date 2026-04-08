const Note = require("../models/Note");

exports.createNote = async (req, res) => {
  try{
    const { title, content, tags } = req.body;

    if(!title) {
      return res.status(400).json({message: "Title is required"});
    }

    const note = await Note.create({
      title,
      content,
      tags
    });
    res.json(note);
  } catch (error){
    res.status(500).json(error);
  }
};

exports.getNotes = async (req, res) => {
  try{
    const {search, tag} = req.query;

    let filter = {};

    if (search) {
   filter.$or = [
    { title: { $regex: search, $options: "i" } },
    { tags: { $regex: search, $options: "i" } }
   ];
  }
  
    if(tag) {
      filter.tags = tag;
    }
    const notes = await
    Note.find(filter).sort({createdAt: -1});

    res.json(notes);
  } catch (error) {
    res.status(500).json(error);
  }
};

exports.getNoteById = async (req, res) => {
  const note = await Note.findById(req.params.id);
  res.json(note);
};

exports.updateNote = async (req, res) => {
  const note = await Note.findByIdAndUpdate(
    req.params.id,
    req.body,
    {new: true}
  );
  res.json(note);
};

exports.deleteNote = async(req, res) => {
  await Note.findByIdAndDelete(req.params.id);
  res.json({message: "Note deleted"});
};