using { cuid, managed } from '@sap/cds/common';

namespace employeemanagement;

entity Employees : cuid, managed {
    employeeCode     : Integer;
    name             : String(100);
    country          : String(50);
    performanceScore : Decimal(5, 2);
    status           : String(20) default 'Active';
    contracts        : Composition of many EmployeeContracts on contracts.employee = $self;
}

entity EmployeeContracts : cuid, managed {
    employee     : Association to Employees;
    contractName : String(100);
    salary       : Decimal(15, 2);
    startDate    : Date;
    endDate      : Date;
}
