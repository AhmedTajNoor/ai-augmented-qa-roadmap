export interface SuccessfulPayroll {
    employeeId: string;
    employeeName: string;
    department: string;
    netSalary: number;
}

export interface FailedPayroll {
    employeeId: string;
    error: string;
}