import { Employee } from '../../core/models/employee.model';

export const MOCK_EMPLOYEES: Employee[] = [
  {
    id: 1,
    employeeId: 'EMP001',
    firstName: 'Sai',
    lastName: 'Harsha',
    email: 'sai.harsha@harshaadmin.com',
    phone: '9876543210',
    department: 'Engineering',
    designation: 'Angular Developer',
    joiningDate: new Date('2023-01-15'),
    status: 'Active'
  },
  {
    id: 2,
    employeeId: 'EMP002',
    firstName: 'Renuka',
    lastName: 'Ambati',
    email: 'renuka.ambati@harshaadmin.com',
    phone: '9876543211',
    department: 'Engineering',
    designation: 'Java Developer',
    joiningDate: new Date('2022-08-10'),
    status: 'Active'
  },
  {
    id: 3,
    employeeId: 'EMP003',
    firstName: 'Pallavi',
    lastName: 'Pattnaik',
    email: 'pallavi.pattnaik@harshaadmin.com',
    phone: '9876543212',
    department: 'Engineering',
    designation: 'UI Developer',
    joiningDate: new Date('2021-11-20'),
    status: 'Inactive'
  }
];