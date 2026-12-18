import {
  Box,
  Card,
  CardContent,
  Typography,
} from "@mui/material";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ReactNode;
  trend?: string;
  trendPositive?: boolean;
}

const StatCard = ({
  title,
  value,
  subtitle,
  icon,
  trend,
  trendPositive = true,
}: StatCardProps) => {
  return (
    <Card
      sx={{
        height: "100%",
        transition: "all 0.2s ease",

        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: "0 8px 20px rgba(16, 24, 40, 0.10)",
        },
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
          }}
        >
          <Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ fontWeight: 500 }}
            >
              {title}
            </Typography>

            <Typography
              variant="h4"
              sx={{
                mt: 1,
                fontWeight: 700,
                letterSpacing: "-0.5px",
              }}
            >
              {value}
            </Typography>
          </Box>

          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: 2,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(37, 99, 235, 0.10)",
              color: "primary.main",
            }}
          >
            {icon}
          </Box>
        </Box>

        {(subtitle || trend) && (
          <Box
            sx={{
              mt: 2,
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            {trend && (
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 600,
                  color: trendPositive
                    ? "success.main"
                    : "error.main",
                }}
              >
                {trend}
              </Typography>
            )}

            {subtitle && (
              <Typography
                variant="caption"
                color="text.secondary"
              >
                {subtitle}
              </Typography>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;