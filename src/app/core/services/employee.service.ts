import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Employee } from '../models/employee.model';
import { MOCK_EMPLOYEES } from '../../shared/constants/mock-employees';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  constructor() {}

  getEmployees(): Observable<Employee[]> {
    return of(MOCK_EMPLOYEES);
  }

}