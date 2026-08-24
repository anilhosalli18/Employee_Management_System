import React, { useEffect, useState } from 'react';
import { deleteEmployee, listEmployees } from '../Services/EmployeeService';
import { listDepartments } from '../Services/DepartmentService';
import { exportToCSV, exportToPDF } from '../Services/ExportUtils';
import { useToast } from './ToastContext';
import { useNavigate } from 'react-router-dom';
import { Download, FileSpreadsheet, FileText, UserPlus, User } from 'lucide-react';

const ListEmployeeComponent = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDepartment, setSelectedDepartment] = useState('');
    const [sortField, setSortField] = useState('id');
    const [sortOrder, setSortOrder] = useState('asc');

    const navigator = useNavigate();
    const { addToast } = useToast() || {};

    useEffect(() => {
        getAllEmployees();
        getDepartments();
    }, []);

    const getAllEmployees = () => {
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.error(error);
        });
    };

    const getDepartments = () => {
        listDepartments().then((response) => {
            setDepartments(response.data);
        }).catch(error => {
            console.error(error);
        });
    };

    const addNewEmployee = () => {
        navigator('/add-employee');
    };

    const updateEmployee = (id) => {
        navigator(`/edit-employee/${id}`);
    };

    const removeEmployee = (id) => {
        if (window.confirm('Are you sure you want to delete this employee?')) {
            deleteEmployee(id).then(() => {
                if (addToast) addToast('Employee deleted successfully', 'success');
                getAllEmployees();
            }).catch(error => {
                if (addToast) addToast('Failed to delete employee', 'danger');
                console.error(error);
            });
        }
    };

    const handleSort = (field) => {
        if (sortField === field) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortOrder('asc');
        }
    };

    // Filter and Sort employees
    const filteredEmployees = employees.filter(employee => {
        const matchesQuery = 
            `${employee.firstName} ${employee.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (employee.email && employee.email.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (employee.designation && employee.designation.toLowerCase().includes(searchQuery.toLowerCase())) ||
            (employee.departmentName && employee.departmentName.toLowerCase().includes(searchQuery.toLowerCase()));

        const matchesDepartment = selectedDepartment === '' || 
            (employee.departmentId && employee.departmentId.toString() === selectedDepartment);

        return matchesQuery && matchesDepartment;
    }).sort((a, b) => {
        let aValue = a[sortField] || '';
        let bValue = b[sortField] || '';

        if (typeof aValue === 'string') aValue = aValue.toLowerCase();
        if (typeof bValue === 'string') bValue = bValue.toLowerCase();

        if (aValue < bValue) return sortOrder === 'asc' ? -1 : 1;
        if (aValue > bValue) return sortOrder === 'asc' ? 1 : -1;
        return 0;
    });

    const getStatusBadge = (status) => {
        switch (status) {
            case 'ACTIVE':
                return <span className='badge bg-success'>Active</span>;
            case 'INACTIVE':
                return <span className='badge bg-secondary'>Inactive</span>;
            case 'ON_LEAVE':
                return <span className='badge bg-warning text-dark'>On Leave</span>;
            default:
                return <span className='badge bg-success'>Active</span>;
        }
    };

    const renderAvatar = (employee) => {
        if (employee.profileImage) {
            return <img src={employee.profileImage} alt='Avatar' className='rounded-circle me-2' style={{ width: '36px', height: '36px', objectFit: 'cover' }} />;
        }
        const initials = `${employee.firstName ? employee.firstName[0] : ''}${employee.lastName ? employee.lastName[0] : ''}`.toUpperCase();
        return (
            <div className='rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-2 fw-bold' style={{ width: '36px', height: '36px', fontSize: '14px' }}>
                {initials || <User size={18} />}
            </div>
        );
    };

    return (
        <div className='container mt-4 mb-5'>
            <div className='d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2'>
                <h2>Employees Directory</h2>
                <div className='d-flex gap-2'>
                    <button className='btn btn-outline-success btn-sm d-flex align-items-center gap-1' onClick={() => exportToCSV(filteredEmployees)}>
                        <FileSpreadsheet size={16} /> Export CSV
                    </button>
                    <button className='btn btn-outline-danger btn-sm d-flex align-items-center gap-1' onClick={() => exportToPDF(filteredEmployees)}>
                        <FileText size={16} /> Export PDF
                    </button>
                    <button className='btn btn-primary d-flex align-items-center gap-1' onClick={addNewEmployee}>
                        <UserPlus size={18} /> Add Employee
                    </button>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className='row mb-3 g-2'>
                <div className='col-md-8'>
                    <input
                        type='text'
                        className='form-control'
                        placeholder='🔍 Search employees by name, email, designation, or department...'
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
                <div className='col-md-4'>
                    <select
                        className='form-select'
                        value={selectedDepartment}
                        onChange={(e) => setSelectedDepartment(e.target.value)}
                    >
                        <option value=''>All Departments</option>
                        {departments.map(dept => (
                            <option key={dept.id} value={dept.id.toString()}>
                                {dept.departmentName}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Table */}
            <div className='card shadow-sm border-0'>
                <div className='card-body p-0'>
                    <table className='table table-striped table-hover mb-0 align-middle'>
                        <thead className='table-dark'>
                            <tr>
                                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('id')}>
                                    ID {sortField === 'id' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                                </th>
                                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('firstName')}>
                                    Employee Name {sortField === 'firstName' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                                </th>
                                <th>Contact Details</th>
                                <th>Designation</th>
                                <th>Department</th>
                                <th style={{ cursor: 'pointer' }} onClick={() => handleSort('salary')}>
                                    Salary {sortField === 'salary' ? (sortOrder === 'asc' ? '▲' : '▼') : ''}
                                </th>
                                <th>Status</th>
                                <th className='text-center'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredEmployees.length > 0 ? (
                                filteredEmployees.map(employee => (
                                    <tr key={employee.id}>
                                        <td>{employee.id}</td>
                                        <td>
                                            <div className='d-flex align-items-center'>
                                                {renderAvatar(employee)}
                                                <strong>{employee.firstName} {employee.lastName}</strong>
                                            </div>
                                        </td>
                                        <td>
                                            <div>{employee.email}</div>
                                            {employee.phone && (
                                                <small className='text-muted d-block'>
                                                    {employee.phone.startsWith('+91') ? '🇮🇳 ' : '📞 '}
                                                    {employee.phone}
                                                </small>
                                            )}
                                        </td>
                                        <td>{employee.designation || 'N/A'}</td>
                                        <td>
                                            {employee.departmentName ? (
                                                <span className='badge bg-info text-dark'>{employee.departmentName}</span>
                                            ) : (
                                                <span className='text-muted'>Unassigned</span>
                                            )}
                                        </td>
                                        <td>
                                            {employee.salary ? `$${Number(employee.salary).toLocaleString()}` : 'N/A'}
                                        </td>
                                        <td>{getStatusBadge(employee.status)}</td>
                                        <td className='text-center'>
                                            <button className='btn btn-info btn-sm me-2' onClick={() => updateEmployee(employee.id)}>Update</button>
                                            <button className='btn btn-danger btn-sm' onClick={() => removeEmployee(employee.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan='8' className='text-center py-4 text-muted'>
                                        No employees matching criteria.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListEmployeeComponent;
