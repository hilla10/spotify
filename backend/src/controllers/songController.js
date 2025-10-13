import Song from '../models/songModel.js';

export const getAllSongs = async (req, res, next) => {
  try {
    const songs = await Song.find().sort({ createdAt: -1 });

    res.status(200).json(songs);
  } catch (error) {
    console.log('Error in getAllSongs controller', error);
    next(error);
  }
};

// Reusable helper function
const getRandomSongs = async (size, errorContext, res, next) => {
  try {
    const songs = await Song.aggregate([
      { $sample: { size } },
      {
        $project: {
          _id: 1,
          title: 1,
          artist: 1,
          imageUrl: 1,
          audioUrl: 1,
        },
      },
    ]);

    res.status(200).json(songs);
  } catch (error) {
    console.log(`Error in ${errorContext} controller:`, error);
    next(error);
  }
};

export const getFeaturedSongs = (req, res, next) =>
  getRandomSongs(6, 'getFeaturedSongs', res, next);

export const getTrendingSongs = (req, res, next) =>
  getRandomSongs(4, 'getTrendingSongs', res, next);

export const getMadeForYouSongs = (req, res, next) =>
  getRandomSongs(4, 'getMadeForYouSongs', res, next);
