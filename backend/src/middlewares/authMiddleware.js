import { clerkClient } from '@clerk/express';

export const protectRoute = async (req, res, next) => {
  try {
    const { userId } = req.auth();

    if (!userId) {
      return res.status(401).json({
        message: 'Unauthorized - you must be logged in',
        clerk: req.auth(),
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      message: 'Error verifying authentication',
      error: error.message,
    });
  }
};

export const requireAdmin = async (req, res, next) => {
  try {
    const currentUser = await clerkClient.users.getUser(req.auth().userId);
    const isAdmin =
      process.env.ADMIN_EMAIL === currentUser.primaryEmailAddress.emailAddress;

    if (!isAdmin) {
      return res
        .status(403)
        .json({ message: 'Unauthorized - you must be an admin', isAdmin });
    }
    next();
  } catch (error) {
    next(error);
  }
};
