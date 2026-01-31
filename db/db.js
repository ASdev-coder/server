const mongoose = require('mongoose');
mongoose.connect(
  "mongodb+srv://fpmkp51group_db_user:DBCONNECT@cluster0.iunlyl4.mongodb.net/?appName=Cluster0",
);
module.exports = mongoose.connection