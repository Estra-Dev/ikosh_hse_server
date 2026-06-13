import User from "../models/User.js";

export const syncUser = async (req, res) => {
  try {
    const userId = req.userId;

    const { email, firstName, lastName, imageUrl } = req.body;

    // const email = email_addresses[0]?.email_address;

    let user = await User.findOne({
      clerkId: userId,
    });

    if (!user) {
      user = await User.create({
        clerkId: userId,
        email,
        firstName,
        lastName,
        imageUrl,
      });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.log(error);

    return res.status(500).json({ message: "Server error" });
  }
};
