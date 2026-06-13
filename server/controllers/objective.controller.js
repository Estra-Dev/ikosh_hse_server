import Objective from "../models/Objective.js";

export const createObjective = async (req, res) => {
  try {
    const objective = await Objective.create(req.body);
    res.status(201).json(objective);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error creating objective" });
  }
};

export const getObjectives = async (req, res) => {
  try {
    const objectives = await Objective.find().sort({ createdAt: -1 });
    res.status(200).json(objectives);
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ message: "Error fetching objectives", error: error.message });
  }
};
