import { MongoClient } from "mongodb"
import { DB_URI, DB_NAME } from "../../config/config.service.js"




const client =new MongoClient(DB_URI, {serverSelectionTimeoutMS:30000})
export const db=client.db(DB_NAME)

export const authenticateDB=async ()=>{
    try {
        await client.connect()
        console.log("DB Connected Successfully 😎");
        
    } catch (error) {
        console.log(`Fail to connect on DB 🤦‍♂️${error}`);
        
    }
}