import React, { useEffect, useState } from 'react';
import { createEmployee, getEmployee, updateEmployee } from '../Services/EmployeeService';
import { listDepartments } from '../Services/DepartmentService';
import { useToast } from './ToastContext';
import { useNavigate, useParams } from 'react-router-dom';

const EmployeeComponent = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [salary, setSalary] = useState('');
    const [designation, setDesignation] = useState('');
    const [status, setStatus] = useState('ACTIVE');
    const [profileImage, setProfileImage] = useState('');
    const [departmentId, setDepartmentId] = useState('');
    const [departments, setDepartments] = useState([]);

    const { id } = useParams();
    const { addToast } = useToast() || {};

    const [errors, setErrors] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    const navigator = useNavigate();

    useEffect(() => {
        listDepartments().then(response => {
            setDepartments(response.data);
        }).catch(error => {
            console.error('Error fetching departments:', error);
        });

        if (id) {
            getEmployee(id).then((response) => {
                setFirstName(response.data.firstName || '');
                setLastName(response.data.lastName || '');
                setEmail(response.data.email || '');
                setPhone(response.data.phone || '');
                setSalary(response.data.salary || '');
                setDesignation(response.data.designation || '');
                setStatus(response.data.status || 'ACTIVE');
                setProfileImage(response.data.profileImage || '');
                setDepartmentId(response.data.departmentId || '');
            }).catch(error => {
                console.error(error);
            });
        }
    }, [id]);

    function saveOrUpdateEmployee(e) {
        e.preventDefault();

        if (validateForm()) {
            const employee = {
                firstName,
                lastName,
                email,
                phone,
                salary: salary ? parseFloat(salary) : null,
                designation,
                status,
                profileImage,
                departmentId: departmentId ? parseInt(departmentId) : null
            };

            if (id) {
                updateEmployee(id, employee).then(() => {
                    if (addToast) addToast('Employee details updated successfully!', 'success');
                    navigator('/employees');
                }).catch(error => {
                    if (addToast) addToast('Failed to update employee', 'danger');
                    console.error(error);
                });
            } else {
                createEmployee(employee).then(() => {
                    if (addToast) addToast('New employee added successfully!', 'success');
                    navigator('/employees');
                }).catch(error => {
                    if (addToast) addToast('Failed to add employee', 'danger');
                    console.error(error);
                });
            }
        }
    }

    function validateForm() {
        let valid = true;
        const errorsCopy = { ...errors };

        if (firstName.trim()) {
            errorsCopy.firstName = '';
        } else {
            errorsCopy.firstName = 'First Name is required';
            valid = false;
        }

        if (lastName.trim()) {
            errorsCopy.lastName = '';
        } else {
            errorsCopy.lastName = 'Last Name is required';
            valid = false;
        }

        if (email.trim()) {
            errorsCopy.email = '';
        } else {
            errorsCopy.email = 'Email is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    }

    function pageTitle() {
        return id ? <h2 className='text-center mb-4'>Update Employee Details</h2> : <h2 className='text-center mb-4'>Add New Employee</h2>;
    }

    return (
        <div className='container mt-4 mb-5'>
            <div className='row'>
                <div className='card col-md-8 offset-md-2 shadow-sm border-0'>
                    <div className='card-body p-4'>
                        {pageTitle()}
                        <form onSubmit={saveOrUpdateEmployee}>
                            <div className='row'>
                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>First Name *</label>
                                    <input
                                        type='text'
                                        placeholder='First Name'
                                        name='firstName'
                                        value={firstName}
                                        className={`form-control ${errors.firstName ? 'is-invalid' : ''}`}
                                        onChange={(e) => setFirstName(e.target.value)}
                                    />
                                    {errors.firstName && <div className='invalid-feedback'>{errors.firstName}</div>}
                                </div>

                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Last Name *</label>
                                    <input
                                        type='text'
                                        placeholder='Last Name'
                                        name='lastName'
                                        value={lastName}
                                        className={`form-control ${errors.lastName ? 'is-invalid' : ''}`}
                                        onChange={(e) => setLastName(e.target.value)}
                                    />
                                    {errors.lastName && <div className='invalid-feedback'>{errors.lastName}</div>}
                                </div>
                            </div>

                            <div className='row'>
                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Email Address *</label>
                                    <input
                                        type='email'
                                        placeholder='email@example.com'
                                        name='email'
                                        value={email}
                                        className={`form-control ${errors.email ? 'is-invalid' : ''}`}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                    {errors.email && <div className='invalid-feedback'>{errors.email}</div>}
                                </div>

                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Phone Number (India +91)</label>
                                    <div className='input-group'>
                                        <span className='input-group-text'>🇮🇳 +91</span>
                                        <input
                                            type='text'
                                            placeholder='98765 43210'
                                            name='phone'
                                            value={phone.startsWith('+91') ? phone.replace('+91', '').trim() : phone}
                                            className='form-control'
                                            onChange={(e) => {
                                                const val = e.target.value;
                                                setPhone(val ? `+91 ${val}` : '');
                                            }}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className='row'>
                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Designation / Role</label>
                                    <input
                                        type='text'
                                        placeholder='e.g. Senior Software Engineer'
                                        name='designation'
                                        value={designation}
                                        className='form-control'
                                        onChange={(e) => setDesignation(e.target.value)}
                                    />
                                </div>

                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Department</label>
                                    <select
                                        className='form-select'
                                        value={departmentId}
                                        onChange={(e) => setDepartmentId(e.target.value)}
                                    >
                                        <option value=''>-- Select Department --</option>
                                        {departments.map(dept => (
                                            <option key={dept.id} value={dept.id}>
                                                {dept.departmentName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className='row'>
                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Annual Salary ($)</label>
                                    <input
                                        type='number'
                                        placeholder='e.g. 75000'
                                        name='salary'
                                        value={salary}
                                        className='form-control'
                                        onChange={(e) => setSalary(e.target.value)}
                                    />
                                </div>

                                <div className='col-md-6 form-group mb-3'>
                                    <label className='form-label'>Employment Status</label>
                                    <select
                                        className='form-select'
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value='ACTIVE'>Active</option>
                                        <option value='INACTIVE'>Inactive</option>
                                        <option value='ON_LEAVE'>On Leave</option>
                                    </select>
                                </div>
                            </div>

                            <div className='form-group mb-4'>
                                <label className='form-label'>Profile Image URL (Avatar)</label>
                                <input
                                    type='url'
                                    placeholder='https://example.com/avatar.jpg'
                                    name='profileImage'
                                    value={profileImage}
                                    className='form-control'
                                    onChange={(e) => setProfileImage(e.target.value)}
                                />
                            </div>

                            <div className='d-flex justify-content-between'>
                                <button type='button' className='btn btn-secondary' onClick={() => navigator('/employees')}>
                                    Cancel
                                </button>
                                <button type='submit' className='btn btn-success px-4'>
                                    Submit
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeComponent;
