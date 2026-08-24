import React, { useEffect, useState } from 'react';
import { listEmployees } from '../Services/EmployeeService';
import { listDepartments } from '../Services/DepartmentService';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
    PieChart, Pie, Cell, Legend 
} from 'recharts';
import { Users, Building2, DollarSign, CheckCircle2 } from 'lucide-react';

const DashboardComponent = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        Promise.all([listEmployees(), listDepartments()]).then(([empRes, deptRes]) => {
            setEmployees(empRes.data);
            setDepartments(deptRes.data);
        }).catch(error => {
            console.error('Error fetching dashboard data:', error);
        });
    }, []);

    // KPI Metrics
    const totalEmployees = employees.length;
    const totalDepartments = departments.length;
    const activeEmployees = employees.filter(e => e.status === 'ACTIVE' || !e.status).length;
    const totalAnnualPayroll = employees.reduce((acc, curr) => acc + (curr.salary || 0), 0);

    // Chart Data 1: Headcount by Department (Matches departmentId OR departmentName)
    const departmentData = departments.map(dept => {
        const count = employees.filter(e => 
            (e.departmentId && String(e.departmentId) === String(dept.id)) ||
            (e.departmentName && e.departmentName.trim().toLowerCase() === dept.departmentName.trim().toLowerCase())
        ).length;

        return {
            name: dept.departmentName,
            Employees: count
        };
    });

    // Chart Data 2: Employee Status Distribution
    const statusCounts = employees.reduce((acc, emp) => {
        const st = emp.status || 'ACTIVE';
        acc[st] = (acc[st] || 0) + 1;
        return acc;
    }, {});

    const pieData = [
        { name: 'Active', value: statusCounts['ACTIVE'] || 0, color: '#198754' },
        { name: 'Inactive', value: statusCounts['INACTIVE'] || 0, color: '#6c757d' },
        { name: 'On Leave', value: statusCounts['ON_LEAVE'] || 0, color: '#ffc107' }
    ].filter(d => d.value > 0);

    return (
        <div className='container mt-4 mb-5'>
            <div className='d-flex justify-content-between align-items-center mb-4'>
                <h2>📊 Executive Analytics Dashboard</h2>
                <span className='badge bg-primary fs-6 px-3 py-2'>Live System Data</span>
            </div>

            {/* KPI Cards Row */}
            <div className='row g-3 mb-4'>
                <div className='col-md-3'>
                    <div className='card shadow-sm border-0 border-start border-primary border-4 p-3'>
                        <div className='d-flex align-items-center justify-content-between'>
                            <div>
                                <small className='text-muted text-uppercase fw-bold'>Total Headcount</small>
                                <h3 className='mb-0 mt-1 fw-bold'>{totalEmployees}</h3>
                            </div>
                            <div className='bg-primary bg-opacity-10 p-3 rounded-circle text-primary'>
                                <Users size={28} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='col-md-3'>
                    <div className='card shadow-sm border-0 border-start border-success border-4 p-3'>
                        <div className='d-flex align-items-center justify-content-between'>
                            <div>
                                <small className='text-muted text-uppercase fw-bold'>Active Staff</small>
                                <h3 className='mb-0 mt-1 fw-bold text-success'>{activeEmployees}</h3>
                            </div>
                            <div className='bg-success bg-opacity-10 p-3 rounded-circle text-success'>
                                <CheckCircle2 size={28} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='col-md-3'>
                    <div className='card shadow-sm border-0 border-start border-info border-4 p-3'>
                        <div className='d-flex align-items-center justify-content-between'>
                            <div>
                                <small className='text-muted text-uppercase fw-bold'>Departments</small>
                                <h3 className='mb-0 mt-1 fw-bold'>{totalDepartments}</h3>
                            </div>
                            <div className='bg-info bg-opacity-10 p-3 rounded-circle text-info'>
                                <Building2 size={28} />
                            </div>
                        </div>
                    </div>
                </div>

                <div className='col-md-3'>
                    <div className='card shadow-sm border-0 border-start border-warning border-4 p-3'>
                        <div className='d-flex align-items-center justify-content-between'>
                            <div>
                                <small className='text-muted text-uppercase fw-bold'>Annual Payroll</small>
                                <h3 className='mb-0 mt-1 fw-bold text-warning'>${totalAnnualPayroll.toLocaleString()}</h3>
                            </div>
                            <div className='bg-warning bg-opacity-10 p-3 rounded-circle text-warning'>
                                <DollarSign size={28} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts Row */}
            <div className='row g-4'>
                <div className='col-md-7'>
                    <div className='card shadow-sm border-0 p-3'>
                        <h5 className='card-title fw-bold mb-3'>Department Headcount</h5>
                        <div style={{ width: '100%', height: 350 }}>
                            <ResponsiveContainer>
                                <BarChart data={departmentData} margin={{ top: 10, right: 20, left: 0, bottom: 65 }}>
                                    <CartesianGrid strokeDasharray='3 3' />
                                    <XAxis 
                                        dataKey='name' 
                                        interval={0} 
                                        angle={-25} 
                                        textAnchor='end' 
                                        height={70} 
                                        tick={{ fontSize: 11, fill: 'currentColor' }} 
                                    />
                                    <YAxis allowDecimals={false} />
                                    <Tooltip />
                                    <Bar dataKey='Employees' fill='#0d6efd' radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                <div className='col-md-5'>
                    <div className='card shadow-sm border-0 p-3'>
                        <h5 className='card-title fw-bold mb-3'>Employment Status</h5>
                        <div style={{ width: '100%', height: 350 }}>
                            <ResponsiveContainer>
                                <PieChart>
                                    <Pie 
                                        data={pieData} 
                                        cx='50%' 
                                        cy='50%' 
                                        innerRadius={60} 
                                        outerRadius={95} 
                                        paddingAngle={5} 
                                        dataKey='value'
                                    >
                                        {pieData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={entry.color} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardComponent;
