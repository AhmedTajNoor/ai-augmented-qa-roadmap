import type {
    Employee,
    EmployeePayroll
} from "../types/employee.types.js";

export const employees: Employee[] = [
    {
        id: "EMP-001",
        fullName: "Rahim Ahmed",
        email: "rahim@example.com",
        phone: "01712345678",
        department: "Engineering",
        designation: "Software Engineer",
        officeLocation: "Dhaka",
        isActive: true
    },
    {
        id: "EMP-002",
        fullName: "Karim Hasan",
        email: "karim@example.com",
        department: "HR",
        designation: "HR Executive",
        officeLocation: "Chattogram",
        isActive: false
    },
    {
        id: "EMP-003",
        fullName: "Tanvir Hasan",
        email: "tanvir@example.com",
        department: "Finance",
        designation: "Finance Executive",
        officeLocation: "Dhaka",
        isActive: true
    },
    {
        id: "EMP-004",
        fullName: "Sadia Rahman",
        email: "sadia@example.com",
        department: "Marketing",
        designation: "Marketing Specialist",
        officeLocation: "Dhaka",
        isActive: true
    },

    {
        id: "EMP-005",
        fullName: "Nusrat Jahan",
        email: "nusrat@example.com",
        department: "Operations",
        designation: "Operations Executive",
        officeLocation: "Chattogram",
        isActive: true
    }
];

export const payrolls: EmployeePayroll[] = [
    {
        employeeId: "EMP-001",
        basicSalary: 50000,
        bonus: 5000,
        deduction: 2000
    },
    {
        employeeId: "EMP-002",
        basicSalary: 35000,
        deduction: 1000
    },
    {
        employeeId: "EMP-003",
        basicSalary: -5000,
        bonus: 1000,
        deduction: 500
    },
    {
        employeeId: "EMP-004",
        basicSalary: 40000,
        bonus: 5000,
        deduction: 2000
    },
    {
        employeeId: "EMP-005",
        basicSalary: 45000,
        bonus: NaN,
        deduction: 1000
    },
    {
        employeeId: "EMP-999",
        basicSalary: 30000,
        bonus: 2000,
        deduction: 1000
    }
];