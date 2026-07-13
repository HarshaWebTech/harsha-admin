import { Component, OnInit, inject } from '@angular/core';
import { EmployeeService } from '../../../../core/services/employee.service';
import { Employee } from '../../../../core/models/employee.model';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header';
import { SearchBoxComponent } from '../../../../shared/components/search-box/search-box';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-employee-list',
  imports: [PageHeaderComponent, SearchBoxComponent, MatTableModule,
    MatIconModule,
    MatChipsModule,
    MatButtonModule,
    MatTooltipModule,
    MatCardModule
  ],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.scss'
})
export class EmployeeList implements OnInit {

  private readonly employeeService = inject(EmployeeService);

  displayedColumns: string[] = [
    'employeeId',
    'name',
    'department',
    'designation',
    'status',
    'actions'
  ];

  employees: Employee[] = [];
  filteredEmployees: Employee[] = [];

  ngOnInit(): void {
    this.loadEmployees();
  }

  onSearch(searchText: string): void {
    const value = searchText.trim().toLowerCase();
    if (!value) {
      this.filteredEmployees = this.employees;
      return;
    }
    this.filteredEmployees = this.employees.filter(employee =>
      employee.employeeId.toLowerCase().includes(value) ||
      employee.firstName.toLowerCase().includes(value) ||
      employee.lastName.toLowerCase().includes(value) ||
      employee.department.toLowerCase().includes(value) ||
      employee.designation.toLowerCase().includes(value)
    );

  }

  private loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (employees) => {
        this.employees = employees;
        this.filteredEmployees = employees;
      },
      error: (error) => {
        console.error('Failed to load employees', error);
      }
    });
  }
}