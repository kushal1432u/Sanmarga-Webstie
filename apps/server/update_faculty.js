const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost:27017/eduverse').then(async () => {
  const result = await mongoose.connection.db.collection('faculties').updateMany(
    { staffType: { $exists: false } },
    { $set: { staffType: 'teaching' } }
  );
  console.log('Migrated faculties:', result.modifiedCount);
  process.exit(0);
});
