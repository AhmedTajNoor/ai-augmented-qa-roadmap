import assert from "node:assert/strict";
import { employees, payrolls } from "./data/employees.js";
import { calculateNetSalary } from "./services/payroll.service.js";
import type {
  SuccessfulPayroll,
  FailedPayroll
} from "./types/payroll-result.types.js";
console.log("========== BATCH PAYROLL REPORT ==========");
function processPayrollBatch(): void {
  // Move your existing batch processing logic here
  const successfulPayrolls: SuccessfulPayroll[] = [];
  const failedPayrolls: FailedPayroll[] = [];

  for (const payroll of payrolls) {
    const employee = employees.find(emp => emp.id === payroll.employeeId);
    if (!employee) {
      failedPayrolls.push({
        employeeId: payroll.employeeId,
        error: "Employee not found."
      });
      continue;
    }

    try {
      // Calculate net salary
      const netSalary = calculateNetSalary(payroll);
      // Store successful payroll
      successfulPayrolls.push({
        employeeId: payroll.employeeId,
        employeeName: employee.fullName,
        department: employee.department,
        netSalary
      });
    } catch (error) {
      // Store failed payroll
      const errorMessage = error instanceof Error
        ? error.message
        : "Unknown payroll processing error.";

      failedPayrolls.push({
        employeeId: payroll.employeeId,
        error: errorMessage
      });
    }
  }

const totalRecords = payrolls.length;
const successfulCount = successfulPayrolls.length;
const failedCount = failedPayrolls.length;
console.log(`Total Records Processed: ${totalRecords}`);
console.log(`Successful Payrolls: ${successfulCount}`);
console.log(`Failed Payrolls: ${failedCount}`);
for (const result of successfulPayrolls) {
  // Display employeeId, employeeName and netSalary
  console.log(`Employee ID: ${result.employeeId}, Name: ${result.employeeName}, Net Salary: ${result.netSalary}`);
}
for (const result of failedPayrolls) {
  // Display employeeId and error
  console.log(`Employee ID: ${result.employeeId}, Error: ${result.error}`);
}

assert.equal(totalRecords, 6);
assert.equal(successfulCount, 3);
assert.equal(failedCount, 3);
assert.ok(
  failedPayrolls.some(
    result => result.employeeId === "EMP-003"
  )
);
assert.ok(
  failedPayrolls.some(
    result => result.employeeId === "EMP-005"
  )
);

assert.ok(
  failedPayrolls.some(
    result => result.employeeId === "EMP-999"
  )
);
assert.equal(totalRecords, successfulCount + failedCount);


console.log("All batch payroll assertions passed!");
console.log("========== END OF REPORT ==========");}
processPayrollBatch();