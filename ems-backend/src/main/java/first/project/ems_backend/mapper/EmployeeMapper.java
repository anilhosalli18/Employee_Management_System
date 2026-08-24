package first.project.ems_backend.mapper;

import first.project.ems_backend.dto.EmployeeDto;
import first.project.ems_backend.entity.Department;
import first.project.ems_backend.entity.Employee;

public class EmployeeMapper {

    public static EmployeeDto mapToEmployeeDto(Employee employee) {
        if (employee == null) {
            return null;
        }
        return new EmployeeDto(
                employee.getId(),
                employee.getFirstName(),
                employee.getLastName(),
                employee.getEmail(),
                employee.getPhone(),
                employee.getSalary(),
                employee.getDesignation(),
                employee.getStatus() != null ? employee.getStatus() : "ACTIVE",
                employee.getProfileImage(),
                employee.getDepartment() != null ? employee.getDepartment().getId() : null,
                employee.getDepartment() != null ? employee.getDepartment().getDepartmentName() : null
        );
    }

    public static Employee mapToEmployee(EmployeeDto employeeDto) {
        if (employeeDto == null) {
            return null;
        }
        Employee employee = new Employee();
        employee.setId(employeeDto.getId());
        employee.setFirstName(employeeDto.getFirstName());
        employee.setLastName(employeeDto.getLastName());
        employee.setEmail(employeeDto.getEmail());
        employee.setPhone(employeeDto.getPhone());
        employee.setSalary(employeeDto.getSalary());
        employee.setDesignation(employeeDto.getDesignation());
        employee.setStatus(employeeDto.getStatus() != null ? employeeDto.getStatus() : "ACTIVE");
        employee.setProfileImage(employeeDto.getProfileImage());

        if (employeeDto.getDepartmentId() != null) {
            Department department = new Department();
            department.setId(employeeDto.getDepartmentId());
            employee.setDepartment(department);
        }

        return employee;
    }
}
