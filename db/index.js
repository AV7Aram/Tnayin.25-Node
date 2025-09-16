const { MongoClient } = require("mongodb");

const URL = "mongodb://localhost:27017/productsDB";

let myDB;

module.exports = {
    connectDb: (cb) => {
        MongoClient.connect(URL)
            .then((client) => {
                myDB = client.db();
                cb();
            })
            .catch((err) => {
                console.log("DB connection error:", err);
                cb(err);
            });
    },
    getDb: () => myDB
};
