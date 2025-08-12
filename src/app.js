const { MongoClient } = require('mongodb')

const connectionUrl = 'mongodb://127.0.0.1:27017'
const dbname = 'TaskDB'

const client = new MongoClient(connectionUrl, {
  serverSelectionTimeoutMS: 5000,
  directConnection: true,
  family: 4
})

console.log('Attempting to connect to MongoDB...')

;(async () => {
  try {
    await client.connect()
    console.log('All Perf')

    const db = client.db(dbname)
    const col = db.collection('persons')

    const r1 = await col.insertOne({ name: 'Khaled', age: 25 })
    console.log('Inserted document 1:', r1.insertedId)

    const r2 = await col.insertOne({ name: 'Nour', age: 30 })
    console.log('Inserted document 2:', r2.insertedId)

    const docs = [
      { name: 'Omar', age: 27 },
      { name: 'Sara', age: 27 },
      { name: 'Hana', age: 27 },
      { name: 'Tamer', age: 27 },
      { name: 'Lina', age: 27 },
      { name: 'Ramy', age: 22 },
      { name: 'Nada', age: 24 },
      { name: 'Yara', age: 29 },
      { name: 'Mina', age: 21 },
      { name: 'Adel', age: 26 }
    ]
    const r3 = await col.insertMany(docs)
    console.log('Inserted documents count:', r3.insertedCount)

    const age27 = await col.find({ age: 27 }).toArray()
    console.log('Documents with age 27:', age27)

    const age27First3 = await col.find({ age: 27 }).limit(3).toArray()
    console.log('First 3 documents with age 27:', age27First3)

    const first4Ids = (await col.find({}).limit(4).project({ _id: 1 }).toArray()).map(d => d._id)

    const up1 = await col.updateMany({ _id: { $in: first4Ids } }, { $set: { name: 'UpdatedName' } })
    console.log('Updated name for documents count:', up1.modifiedCount)

    const up2 = await col.updateMany({ _id: { $in: first4Ids } }, { $inc: { age: 1 } })
    console.log('Incremented age by 1 for documents count:', up2.modifiedCount)

    const up3 = await col.updateMany({}, { $inc: { age: 10 } })
    console.log('Incremented age by 10 for documents count:', up3.modifiedCount)

    const del = await col.deleteMany({ age: 41 })
    console.log('Deleted documents count:', del.deletedCount)
  } catch (e) {
    console.log('Connection failed:', e.message)
  } finally {
    try { await client.close() } catch (_) {}
  }
})()
