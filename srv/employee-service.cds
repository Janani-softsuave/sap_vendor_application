using { employeemanagement as db } from '../db/schema';

service EmployeeService {
    @cds.redirection.target
    entity Employees         as projection on db.Employees;
    entity EmployeeContracts as projection on db.EmployeeContracts;

    entity EmployeeSummary as select from db.Employees {
        key ID,
        name,
        country,
        status,
        performanceScore
    };

    function welcomeCapm(message : String) returns String;
}
