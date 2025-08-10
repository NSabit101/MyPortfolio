import mongoose from 'mongoose';

const educationsSchema = new mongoose.Schema({
  title: String,
  firstname: String,
  lastname: String,
  email: String,
  completion: Date,
  description: String
});

export default mongoose.model('educations', educationsSchema);
