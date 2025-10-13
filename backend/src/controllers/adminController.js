import cloudinary from '../lib/cloudinary.js';
import Album from '../models/albumModel.js';
import Song from '../models/songModel.js';
import path from 'path';
import fs from 'fs';

// helper function for cloudinary uploads
const uploadToCloudinary = async (file) => {
  if (!file) throw new Error('No file provided');

  try {
    if (file.tempFilePath) {
      // Upload from temp file
      const filePath = file.tempFilePath.replace(/\\/g, '/'); // normalize Windows path
      const result = await cloudinary.uploader.upload(filePath, {
        resource_type: 'auto',
      });
      return result.secure_url;
    } else if (file.data) {
      // Upload from buffer using upload_stream
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { resource_type: 'auto' },
          (error, result) => {
            if (error) return reject(error);
            resolve(result.secure_url);
          }
        );
        stream.end(file.data);
      });
    } else {
      throw new Error('File has no tempFilePath or data');
    }
  } catch (error) {
    console.error('Error in uploadToCloudinary', error);
    throw new Error('Error uploading file to Cloudinary');
  }
};

export const createSong = async (req, res, next) => {
  try {
    if (!req.files || !req.files.audioFile || !req.files.imageFile) {
      return res.status(400).json({ message: 'please upload all files' });
    }

    const { title, artist, albumId, duration } = req.body;

    const audioFile = req.files.audioFile;
    const imageFile = req.files.imageFile;

    const audioUrl = await uploadToCloudinary(audioFile);
    const imageUrl = await uploadToCloudinary(imageFile);

    const song = new Song({
      title,
      artist,
      albumId: albumId || null,
      audioUrl,
      imageUrl,
      duration,
    });

    await song.save();

    //   if song belongs to on album, update the album's songs array
    if (albumId) {
      await Album.findByIdAndUpdate(albumId, {
        $push: { songs: song._id },
      });
    }

    res.status(201).json(song);
  } catch (error) {
    console.log('Error in createSong', error);
    next(error);
  }
};

export const deleteSong = async (req, res, next) => {
  try {
    const { id } = req.params;

    const song = await Song.findById(id);

    // if song belongs to on album, update the album's songs array

    if (song.albumId) {
      await Album.findByIdAndUpdate(song.albumId, {
        $pull: { songs: song._id },
      });
    }

    await Song.findByIdAndDelete(id);

    res.status(200).json({ message: 'Song deleted successfully' });
  } catch (error) {
    console.log('Error in DeletingSong', error);
    next(error);
  }
};

export const createAlbum = async (req, res, next) => {
  try {
    const { title, artist, releaseYear } = req.body;

    const { imageFile } = req.files;

    const imageUrl = await uploadToCloudinary(imageFile);

    const album = new Album({
      title,
      artist,
      imageUrl,
      releaseYear,
    });

    await album.save();
    res.status(201).json(album);
  } catch (error) {
    console.log('Error in creatingAlbum', error);
    next(error);
  }
};
export const deleteAlbum = async (req, res, next) => {
  try {
    const { id } = req.params;

    await Song.deleteMany({ albumId: id });
    await Album.findByIdAndDelete(id);

    res.status(200).json({ message: 'Album deleted successfully.' });
  } catch (error) {
    console.log('Error in creatingAlbum', error);
    next(error);
  }
};

export const checkAdmin = async (req, res, next) => {
  res.status(200).json({ admin: true });
};
