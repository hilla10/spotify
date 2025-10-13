import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    mongoose.connection.on('connected', () => console.log('DB Connected!'));

    await mongoose.connect(`${process.env.MONGODB_URI}/spotify-clone`);
  } catch (error) {
    console.error('error connecting to mongoDB', error.message);
    console.log(error);
    process.exit(1); // 1 means failure
  }
};

export default connectDB;
