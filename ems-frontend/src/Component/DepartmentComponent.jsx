import React, { useEffect, useState } from 'react';
import { createDepartment, getDepartmentById, updateDepartment } from '../Services/DepartmentService';
import { useToast } from './ToastContext';
import { useNavigate, useParams } from 'react-router-dom';

const DepartmentComponent = () => {
    const [departmentName, setDepartmentName] = useState('');
    const [departmentDescription, setDepartmentDescription] = useState('');
    const [errors, setErrors] = useState({ departmentName: '', departmentDescription: '' });

    const navigator = useNavigate();
    const { id } = useParams();
    const { addToast } = useToast() || {};

    useEffect(() => {
        if (id) {
            getDepartmentById(id).then((response) => {
                setDepartmentName(response.data.departmentName);
                setDepartmentDescription(response.data.departmentDescription || '');
            }).catch(error => {
                console.error(error);
            });
        }
    }, [id]);

    const saveOrUpdateDepartment = (e) => {
        e.preventDefault();

        if (validateForm()) {
            const department = { departmentName, departmentDescription };

            if (id) {
                updateDepartment(id, department).then(() => {
                    if (addToast) addToast('Department updated successfully!', 'success');
                    navigator('/departments');
                }).catch(error => {
                    if (addToast) addToast('Failed to update department. Name may already exist.', 'danger');
                    console.error(error);
                });
            } else {
                createDepartment(department).then(() => {
                    if (addToast) addToast('Department created successfully!', 'success');
                    navigator('/departments');
                }).catch(error => {
                    if (addToast) addToast(`Department '${departmentName}' already exists or server error.`, 'danger');
                    console.error(error);
                });
            }
        }
    };

    const validateForm = () => {
        let valid = true;
        const errorsCopy = { ...errors };

        if (departmentName.trim()) {
            errorsCopy.departmentName = '';
        } else {
            errorsCopy.departmentName = 'Department name is required';
            valid = false;
        }

        setErrors(errorsCopy);
        return valid;
    };

    const pageTitle = () => {
        return id ? <h2 className='text-center mb-4'>Update Department</h2> : <h2 className='text-center mb-4'>Add Department</h2>;
    };

    return (
        <div className='container mt-5'>
            <div className='row'>
                <div className='card col-md-6 offset-md-3 shadow-sm border-0'>
                    <div className='card-body p-4'>
                        {pageTitle()}
                        <form onSubmit={saveOrUpdateDepartment}>
                            <div className='form-group mb-3'>
                                <label className='form-label'>Department Name *</label>
                                <input
                                    type='text'
                                    placeholder='Enter Department Name (e.g. Information Technology)'
                                    name='departmentName'
                                    value={departmentName}
                                    className={`form-control ${errors.departmentName ? 'is-invalid' : ''}`}
                                    onChange={(e) => setDepartmentName(e.target.value)}
                                />
                                {errors.departmentName && <div className='invalid-feedback'>{errors.departmentName}</div>}
                            </div>

                            <div className='form-group mb-4'>
                                <label className='form-label'>Department Description</label>
                                <textarea
                                    placeholder='Enter Department Description'
                                    name='departmentDescription'
                                    value={departmentDescription}
                                    className='form-control'
                                    rows='3'
                                    onChange={(e) => setDepartmentDescription(e.target.value)}
                                />
                            </div>

                            <div className='d-flex justify-content-between'>
                                <button type='button' className='btn btn-secondary' onClick={() => navigator('/departments')}>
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

export default DepartmentComponent;
