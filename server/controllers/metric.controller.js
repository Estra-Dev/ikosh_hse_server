import KPI from "../models/KPI.js";
import Objective from "../models/Objective.js";
import Target from "../models/Target.js";

const calculateAverage = (values) => {
  if (values.length === 0) return 0;

  return Math.round(
    values.reduce((sum, value) => sum + value, 0) / values.length,
  );
};

export const getDashboardMetrics = async (req, res) => {
  try {
    const objectives = await Objective.find();
    const targets = await Target.find();
    const kpis = await KPI.find();

    const completedObjectives = objectives.filter(
      (o) => o.status === "completed",
    ).length;

    const objectiveCompletion =
      objectives.length > 0
        ? Math.round((completedObjectives / objectives.length) * 100)
        : 0;

    const targetAchievement =
      targets.length > 0
        ? Math.round(
            targets.reduce(
              (sum, target) =>
                sum + (target.actualValue / target.targetValue) * 100,
              0,
            ) / targets.length,
          )
        : 0;

    const kpiAchievement =
      kpis.length > 0
        ? Math.round(
            kpis.reduce(
              (sum, kpi) => sum + (kpi.actual / kpi.target) * 100,
              0,
            ) / kpis.length,
          )
        : 0;

    const overallScore = Math.round(
      (objectiveCompletion + targetAchievement + kpiAchievement) / 3,
    );

    const categoryScore = {
      safety: [],
      environment: [],
      training: [],
      compliance: [],
    };

    kpis.forEach((kpi) => {
      const achievement = (kpi.actual / kpi.target) * 100;

      categoryScore[kpi.category].push(achievement);
    });

    const safetyScore = calculateAverage(categoryScore.safety);
    const environmentScore = calculateAverage(categoryScore.environment);
    const trainingScore = calculateAverage(categoryScore.training);
    const complianceScore = calculateAverage(categoryScore.compliance);

    return res.json({
      overview: {
        overallScore,
        objectiveCompletion,
        targetAchievement,
        kpiAchievement,
      },

      counts: {
        totalObjectives: objectives.length,
        totalTargets: targets.length,
        totalKPIs: kpis.length,
      },

      categories: {
        safety: safetyScore,
        environment: environmentScore,
        training: trainingScore,
        compliance: complianceScore,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error fetching dashboard metrics" });
  }
};
