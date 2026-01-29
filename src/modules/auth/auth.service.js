
import {UserModel} from "../../DB/model/user.model.js";
export const signup = async (inputs) => {
    const{firstName , midleName , lastName , email , password}=inputs
    const user=await UserModel.insertOne({firstName , midleName , lastName , email , password})
    return user
}
export const createAuthor = async (inputs) => {
    const{name , nationality}=inputs
    const user=await UserModel.insertOne(inputs)
    return user
}
export const createbooks= async (inputs) => {
    const{title, author,year,genres}=inputs
    const user=await UserModel.insertOne({title, author,year,genres})
    return user
}
export const Insertmultiple= async (inputs) => {
    const{title, author,year,genres}=inputs
    const user=await UserModel.insertMany({title, author,year,genres})
    return user
}
export const insertlog= async (inputs) => {
    const{book_id, action}=inputs
    const user=await UserModel.insert({book_id, action})
    return user
}
export const updatebooks= async (title,{year}) => {
    const user=await UserModel.updateOne({_title: Object.createFromHexString(title)}, {$set:{year}})
    if (!user.matchedCount) {
        throw new Error ("Invaild account title" , {case:{status:404}})
    }
    return user
}
// export const FindaBook= async (inputs) => {
//     const user=await UserModel.findOne({where:{title}})
//     return user
// }

export const findBooksByYear = async (req, res) => {
  try {
    const from = Number(req.query.from);
    const to = Number(req.query.to);

    const books = await UserModel.findAll({
      publicationYear: { $gte: from, $lte: to }
    });

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const findBooksByGenre = async (req, res) => {
  try {
    const genre = req.query.genre;

    const books = await Book.find({
      genre: { $regex: genre, $options: "i" } 
    });

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const findBooksWithSkipLimit = async (req, res) => {
  try {
    const books = await UserModel.find()
      .sort({ publicationYear: -1 }) 
      .skip(2)                        
      .limit(3);           

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const findBooksYearInteger = async (req, res) => {
  try {
    const books = await UserModel.find({
      publicationYear: { $type: "int" } 
    });

    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
