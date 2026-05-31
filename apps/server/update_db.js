const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/eduverse').then(async () => {
  const result = await mongoose.connection.db.collection('events').updateMany(
    { category: 'academic' },
    { $set: { category: 'college' } }
  );
  console.log('Modified:', result.modifiedCount);
  process.exit(0);
});
