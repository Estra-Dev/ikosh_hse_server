import Objective from "../models/Objective.js";
import Target from "../models/Target.js";

export const createTarget = async (req, res) => {
  try {
    const target = await Target.create(req.body);

    // Add the target to the corresponding objective
    if (target.objective) {
      const added = await Objective.findByIdAndUpdate(
        target.objective,
        {
          $push: {
            targets: target._id,
          },
        },
        { new: true },
      );
      console.log(added);
    }

    res.status(201).json(target);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error creating target" });
  }
};

export const getTargets = async (req, res) => {
  try {
    const targets = await Target.find()
      .populate("objective")
      .sort({ createdAt: -1 });

    res.status(200).json(targets);
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ message: "Error fetching targets", error: error.message });
  }
};
