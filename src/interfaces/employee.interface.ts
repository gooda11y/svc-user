export interface EmployeeInfo {
  companyCode: string;
  companyName: string;
  employeeNumber: string;
  departmentCode: string;
  departmentName: string;
  count: number;
}

export interface GetEmployeeResponse {
  status: number;
  message: string;
  data?: EmployeeInfo;
}
