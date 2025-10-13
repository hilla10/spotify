import Album from '../models/albumModel.js';
import Song from '../models/songModel.js';
import User from '../models/userModel.js';

export const getStats = async (req, res, next) => {
  try {
    // const totalSongs = await Song.countDocuments();
    // const totalAlbums = await Album.countDocuments();
    // const totalUsers = await User.countDocuments();

    const [totalSongs, totalAlbums, totalUsers, uniqueArtists] =
      await Promise.all([
        await Song.countDocuments(),
        await Album.countDocuments(),
        await User.countDocuments(),

        Song.aggregate([
          {
            $unionWith: {
              coll: 'albums',
              pipeline: [],
            },
          },
          {
            $group: {
              _id: '$artist',
            },
          },

          { $count: 'count' },
        ]),
      ]);

    res.status(200).json({
      totalSongs,
      totalAlbums,
      totalUsers,
      totalArtists: uniqueArtists[0]?.count || 0,
    });
  } catch (error) {
    console.log('Error in statistic controller', error);
    next(error);
  }
};
