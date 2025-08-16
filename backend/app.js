const express = require('express');
const app = express();
const {connectDatabase} = require('./server.js')
connectDatabase()
const create = require('./controller/create.js')
const read = require('./controller/read.js')
const update = require('./controller/update.js')
const deleted = require('./controller/deleted.js')
const cors = require('cors')
app.use(express.json());
app.use(cors())


app.post('/api/create_user',create);
app.get('/api/read_user',read);
app.put('/api/update_user/:id',update);
app.delete('/api/delete_user/:id',deleted);


app.listen(process.env.PORT, () => {
    console.log("app is running on port ",process.env.PORT  );
})