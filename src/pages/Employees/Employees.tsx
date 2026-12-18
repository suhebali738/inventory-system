import { useMemo, useState } from "react";

import {
  Box,
  Button,
  Chip,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";

import { useAppContext } from "../../context/AppContext";
import AddEmployeeDialog from "../../components/employees/AddEmployeeDialog";

const Employees = () => {
  const {
    dashboardEmployees: employees,
    addEmployee,
    nextEmployeeCode,
    nextEmployeeId,
    can,
  } = useAppContext();
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const departments = useMemo(
    () =>
      Array.from(
        new Set(employees.map((employee) => employee.department))
      ).sort(),
    [employees]
  );

  const cities = useMemo(
    () =>
      Array.from(new Set(employees.map((employee) => employee.city))).sort(),
    [employees]
  );

  const filteredEmployees = useMemo(() => {
    const search = searchTerm.toLowerCase().trim();

    return employees.filter((employee) => {
      const matchesSearch =
        employee.employeeName.toLowerCase().includes(search) ||
        employee.employeeCode.toLowerCase().includes(search) ||
        employee.email.toLowerCase().includes(search);
      const matchesDepartment =
        departmentFilter === "all" ||
        employee.department === departmentFilter;
      const matchesCity = cityFilter === "all" || employee.city === cityFilter;
      const matchesStatus =
        statusFilter === "all" || employee.status === statusFilter;

      return (
        matchesSearch && matchesDepartment && matchesCity && matchesStatus
      );
    });
  }, [employees, searchTerm, departmentFilter, cityFilter, statusFilter]);

  const handleResetFilters = () => {
    setSearchTerm("");
    setDepartmentFilter("all");
    setCityFilter("all");
    setStatusFilter("all");
  };

  const handleAddEmployee = (
    employee: Parameters<typeof addEmployee>[0]
  ) => {
    addEmployee(employee);
    setSearchTerm("");
    setDepartmentFilter("all");
    setCityFilter("all");
    setStatusFilter("all");
    setIsAddDialogOpen(false);
  };

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          flexDirection: { xs: "column", sm: "row" },
          gap: 2,
          mb: 2,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight="bold">
            Employee Management
          </Typography>
          <Typography color="text.secondary">
            Manage and monitor employees across your organization.
          </Typography>
        </Box>
        {can("employees:manage") && (
          <Button
            variant="contained"
            startIcon={<PersonAddAlt1Icon />}
            onClick={() => setIsAddDialogOpen(true)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Add Employee
          </Button>
        )}
      </Box>

      <Paper
        elevation={1}
        sx={{
          p: 2,
          mb: 3,
          borderRadius: 2,
        }}
      >
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "repeat(2, 1fr)",
              lg: "repeat(4, minmax(0, 1fr))",
            },
            gap: 2,
          }}
        >
          <TextField
            placeholder="Search Employees"
            size="small"
            fullWidth
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
          />

          <TextField
            select
            label="Department"
            size="small"
            fullWidth
            value={departmentFilter}
            onChange={(event) => setDepartmentFilter(event.target.value)}
          >
            <MenuItem value="all">All Departments</MenuItem>
            {departments.map((department) => (
              <MenuItem key={department} value={department}>
                {department}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="City"
            size="small"
            fullWidth
            value={cityFilter}
            onChange={(event) => setCityFilter(event.target.value)}
          >
            <MenuItem value="all">All Cities</MenuItem>
            {cities.map((city) => (
              <MenuItem key={city} value={city}>
                {city}
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            label="Status"
            size="small"
            fullWidth
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
          >
            <MenuItem value="all">All Statuses</MenuItem>
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </TextField>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1,
            mt: 2,
          }}
        >
          <Typography variant="body2" color="text.secondary">
            Showing {filteredEmployees.length} of {employees.length}{" "}
            employees
          </Typography>
          <Button
            variant="text"
            onClick={handleResetFilters}
            sx={{
              color: "primary.main",
              fontWeight: 600,
              fontSize: 14,
              textTransform: "none",
              minWidth: 120,
              whiteSpace: "nowrap",
            }}
          >
            Reset Filters
          </Button>
        </Box>
      </Paper>

      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid #e5e7eb",
          overflow: "hidden",
        }}
      >
        <TableContainer>
          <Table sx={{ minWidth: 1000 }}>
            <TableHead>
              <TableRow sx={{ backgroundColor: "#f5f6fa" }}>
                <TableCell><strong>Employee Code</strong></TableCell>
                <TableCell><strong>Employee Name</strong></TableCell>
                <TableCell><strong>Department</strong></TableCell>
                <TableCell><strong>Email</strong></TableCell>
                <TableCell><strong>Phone</strong></TableCell>
                <TableCell><strong>City</strong></TableCell>
                <TableCell><strong>Status</strong></TableCell>
                <TableCell><strong>Created Date</strong></TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <TableRow key={employee.id} hover>
                    <TableCell>{employee.employeeCode}</TableCell>
                    <TableCell>
                      <Typography fontWeight="medium">
                        {employee.employeeName}
                      </Typography>
                    </TableCell>
                    <TableCell>{employee.department}</TableCell>
                    <TableCell>{employee.email}</TableCell>
                    <TableCell>{employee.phone}</TableCell>
                    <TableCell>{employee.city}</TableCell>
                    <TableCell>
                      <Chip
                        label={
                          employee.status === "active" ? "Active" : "Inactive"
                        }
                        color={
                          employee.status === "active" ? "success" : "error"
                        }
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{employee.createdDate}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} align="center">
                    <Typography color="text.secondary" py={2}>
                      No employees found.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {can("employees:manage") && (
        <AddEmployeeDialog
          open={isAddDialogOpen}
          onClose={() => setIsAddDialogOpen(false)}
          onSave={handleAddEmployee}
          nextEmployeeCode={nextEmployeeCode}
          nextEmployeeId={nextEmployeeId}
        />
      )}
    </Box>
  );
};

export default Employees;
