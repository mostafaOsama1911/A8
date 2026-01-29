import { db } from "../connection.db.js";
export const users =[]


export const UserModel = await db.createCollection("book", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["title"],
      properties: {
        title: {
          bsonType: "string",
          description: "must be a string and not empty",
          minLength: 1
        }
      }
    }
  },
  validationLevel: "strict",
  validationAction: "error"
})
export const UserModel1 = await db.createCollection("logs", {
  validator: {
    serverSelectionTimeoutMS:1000,
  }})

// export const UserModel1 =await db.authors.incertMan({
//   name: "Naguib Mahfouz",
//   country: "Egypt",
//   birthYear: 1911
// })

