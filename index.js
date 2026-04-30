const JSONServer = require('json-server')
const MpServer = JSONServer.create()
const router = JSONServer.router('db.json')
const middleware = JSONServer.defaults()



const PORT = process.env.PORT || 4000;

MpServer.use(middleware)
MpServer.use(router)

MpServer.listen(PORT,()=>{
  console.log(`Media-player server started running PORT:${PORT} & waiting for the cllient request`);
  
})