import Incident from "../models/Incident.js";
import User from "../models/User.js";

export const createIncident = async (req, res) => {
  try {
    const {
      title,
      description,
      incidentType,
      severity,
      location,
      department,
      reportedBy,
    } = req.body;

    const userId = req.userId;
    const user = await User.findOne({ clerkId: userId });

    console.log(user._id);

    const incident = await Incident.create({
      ...req.body,
      reportedBy: user._id,
    });

    res.status(201).json(incident);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error creating incident" });
  }
};

export const getIncidents = async (req, res) => {
  try {
    const incidents = await Incident.find().sort({ createdAt: -1 });

    res.status(200).json(incidents);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error fetching incidents" });
  }
};

export const getIncidentsMetrics = async (req, res) => {
  try {
    const incidents = await Incident.find();

    const total = incidents.length;

    const open = incidents.filter((i) => i.status === "open").length;

    const investigating = incidents.filter(
      (i) => i.status === "investigating",
    ).length;

    const resolved = incidents.filter((i) => i.status === "resolved").length;

    const closed = incidents.filter((i) => i.status === "closed").length;

    const critical = incidents.filter((i) => i.severity === "critical").length;

    const nearMiss = incidents.filter(
      (i) => i.incidentType === "near_miss",
    ).length;

    return res.json({
      total,
      open,
      investigating,
      resolved,
      closed,
      critical,
      nearMiss,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error Fetching Incident metrics" });
  }
};

export const updateIncidentStatus = async (req, res) => {
  try {
    const incident = await Incident.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
      },
      {
        returnDocument: "after",
        runValidators: true,
      },
    );

    res.status(200).json(incident);
  } catch (error) {
    console.log(error);

    res.status(500).json({ message: "Error Updating Incident" });
  }
};
