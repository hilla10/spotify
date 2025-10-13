import mongoose from 'mongoose';
import Album from '../models/albumModel.js';

export const getAllAlbums = async (req, res, next) => {
  try {
    const albums = await Album.find();
    res.status(200).json(albums);
  } catch (error) {
    console.log('Error in GetAllAlbum Controller', error);
    next(error);
  }
};
export const getAlbumById = async (req, res, next) => {
  try {
    const { albumId } = req.params;

    // ✅ Check if albumId is a valid ObjectId before querying
    if (!mongoose.Types.ObjectId.isValid(albumId)) {
      return res.status(400).json({
        message: "Couldn't find that Album",
      });
    }

    const album = await Album.findById(albumId).populate('songs');
    if (!album) {
      return res.status(400).json({
        message: "Couldn't find that Album",
      });
    }

    res.status(200).json(album);
  } catch (error) {
    console.log('Error in getAlbumById Controller', error);
    next(error);
  }
};
