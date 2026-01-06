const User = require("../models/user");

// ADD TO MY LIST
exports.addToMyList = async (req, res) => {
  try {
    const { movieId, title, poster } = req.body;

    const user = await User.findById(req.userId);

    // prevent duplicate
    const exists = user.myList.find(
      (m) => m.movieId === movieId
    );

    if (exists) {
      return res.status(400).json({ message: "Already in My List" });
    }

    user.myList.push({ movieId, title, poster });
    await user.save();

    res.json({ message: "Added to My List" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// GET MY LIST
exports.getMyList = async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user.myList);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// REMOVE FROM MY LIST
exports.removeFromMyList = async (req, res) => {
  try {
    const { movieId } = req.params;

    const user = await User.findById(req.userId);

    user.myList = user.myList.filter(
      (m) => m.movieId !== Number(movieId)
    );

    await user.save();

    res.json({ message: "Removed from My List" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};
