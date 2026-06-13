import CorrectiveAction from "../models/CorrectiveAction.js";

export const createCorrectiveAction = async (req, res) => {
  try {
    const correctiveAction = await CorrectiveAction.create(req.body);

    res.status(201).json(correctiveAction);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error Creating Corrective Action" });
  }
};

export const getCorrectiveActions = async (req, res) => {
  try {
    const actions = CorrectiveAction.find()
      .populate("incident")
      .populate("assignedTo")
      .sort({ createdAt: -1 });

    res.status(200).json(actions);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error Fetching Corrective Action" });
  }
};
