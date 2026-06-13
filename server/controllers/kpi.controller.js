import KPI from "../models/KPI.js";

export const createKPI = async (req, res) => {
  try {
    const kpi = KPI.create(req.body);
    res.status(201).json(kpi);
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ message: "Error Creating KPI", error: error.message });
  }
};

export const getKpis = async (req, res) => {
  try {
    const kpis = await KPI.find().sort({
      createdAt: -1,
    });

    res.status(200).json(kpis);
  } catch (error) {
    console.log(error);

    res
      .status(500)
      .json({ message: "Error Fetching KPIs", error: error.message });
  }
};
