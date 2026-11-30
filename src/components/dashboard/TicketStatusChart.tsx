import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface DashboardTicket {
  id: number;
  status: string;
  priority: string;
}

interface TicketStatusChartProps {
  tickets: DashboardTicket[];
}

const TicketStatusChart = ({
  tickets,
}: TicketStatusChartProps) => {
  const statusCounts = tickets.reduce<Record<string, number>>(
    (acc, ticket) => {
      acc[ticket.status] =
        (acc[ticket.status] || 0) + 1;

      return acc;
    },
    {}
  );

  const ticketData = Object.entries(statusCounts).map(
    ([status, count]) => ({
      status:
        status === "in-progress"
          ? "In Progress"
          : status.charAt(0).toUpperCase() +
            status.slice(1),
      count,
    })
  );

  return (
    <Card sx={{ height: "100%" }}>
      <CardContent>
        <Typography
          variant="h6"
          sx={{ fontWeight: 600, mb: 2 }}
        >
          Ticket Status
        </Typography>

        <Box
          sx={{
            width: "100%",
            height: 320,
          }}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={ticketData}
              margin={{
                top: 10,
                right: 10,
                left: 0,
                bottom: 10,
              }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="status"
                tick={{ fontSize: 12 }}
              />

              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12 }}
              />

              <Tooltip />

              <Bar
                dataKey="count"
                fill="#2563eb"
                radius={[6, 6, 0, 0]}
                barSize={45}
              />
            </BarChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
};

export default TicketStatusChart;