import React, { useEffect, useState } from 'react';
import { deleteDepartment, listDepartments } from '../Services/DepartmentService';
import { Link, useNavigate } from 'react-router-dom';

const ListDepartmentComponent = () => {
    const [departments, setDepartments] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');
    const navigator = useNavigate();

    useEffect(() => {
        getAllDepartments();
    }, []);

    const getAllDepartments = () => {
        listDepartments().then((response) => {
            setDepartments(response.data);
        }).catch(error => {
            console.error(error);
        });
    };

    const updateDepartment = (id) => {
        navigator(`/edit-department/${id}`);
    };

    const removeDepartment = (id) => {
        if (window.confirm('Are you sure you want to delete this department?')) {
            deleteDepartment(id).then(() => {
                getAllDepartments();
            }).catch(error => {
                console.error(error);
            });
        }
    };

    const filteredDepartments = departments.filter(dept => 
        dept.departmentName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dept.departmentDescription?.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className='container mt-4'>
            <div className='d-flex justify-content-between align-items-center mb-3'>
                <h2>Departments Directory</h2>
                <Link to='/add-department' className='btn btn-primary'>
                    + Add Department
                </Link>
            </div>

            <div className='mb-3'>
                <input
                    type='text'
                    className='form-control'
                    placeholder='🔍 Search departments by name or description...'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            <div className='card shadow-sm'>
                <div className='card-body p-0'>
                    <table className='table table-striped table-hover mb-0'>
                        <thead className='table-dark'>
                            <tr>
                                <th>ID</th>
                                <th>Department Name</th>
                                <th>Description</th>
                                <th className='text-center'>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredDepartments.length > 0 ? (
                                filteredDepartments.map(department => (
                                    <tr key={department.id}>
                                        <td>{department.id}</td>
                                        <td><strong>{department.departmentName}</strong></td>
                                        <td>{department.departmentDescription || 'N/A'}</td>
                                        <td className='text-center'>
                                            <button className='btn btn-info btn-sm me-2' onClick={() => updateDepartment(department.id)}>Update</button>
                                            <button className='btn btn-danger btn-sm' onClick={() => removeDepartment(department.id)}>Delete</button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan='4' className='text-center py-3 text-muted'>No departments found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ListDepartmentComponent;
