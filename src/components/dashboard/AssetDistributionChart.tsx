import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import type { DashboardAsset } from "../../data/dashboardData";

interface AssetDistributionChartProps {
  assets: DashboardAsset[];
}

const COLORS = [
  "#2563eb",
  "#7c3aed",
  "#16a34a",
  "#f59e0b",
  "#ef4444",
  "#64748b",
];

const AssetDistributionChart = ({
  assets,
}: AssetDistributionChartProps) => {
  const assetCounts = assets.reduce<Record<string, number>>(
    (acc, asset) => {
      acc[asset.assetType] =
        (acc[asset.assetType] || 0) + 1;

      return acc;
    },
    {}
  );

  const assetData = Object.entries(assetCounts).map(
    ([name, value]) => ({
      name:
        name.charAt(0).toUpperCase() +
        name.slice(1),
      value,
    })
  );

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, mb: 2 }}
        >
          Asset Distribution
        </Typography>

        <Box
          sx={{
            width: "100%",
            height: 320,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={assetData}
                cx="50%"
                cy="50%"
                innerRadius={75}
                outerRadius={110}
                paddingAngle={2}
                dataKey="value"
              >
                {assetData.map((entry, index) => (
                  <Cell
                    key={`cell-${entry.name}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>

              <Tooltip />

              <Legend
                verticalAlign="bottom"
                height={36}
              />
            </PieChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default AssetDistributionChart;