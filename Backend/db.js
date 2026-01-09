const mongoose = require ('mongoose');

const mongoURI = "mongodb://localhost:27017/inotebook";

const connectToMongo = async ()=>{
    try {
        await mongoose.connect(mongoURI);
        console.log("connection to mongo successful");
    } catch(error) {
        console.error("connection to mongo failed", error);
    }
}

module.exports = connectToMongo;