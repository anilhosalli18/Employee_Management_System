import jsPDF from 'jspdf';
import 'jspdf-autotable';

// Export Employees to CSV
export const exportToCSV = (employees, filename = 'employees_report.csv') => {
    if (!employees || employees.length === 0) return;

    const headers = ['ID', 'First Name', 'Last Name', 'Email', 'Phone', 'Designation', 'Department', 'Salary', 'Status'];
    const rows = employees.map(emp => [
        emp.id,
        `"${emp.firstName || ''}"`,
        `"${emp.lastName || ''}"`,
        `"${emp.email || ''}"`,
        `"${emp.phone || ''}"`,
        `"${emp.designation || ''}"`,
        `"${emp.departmentName || 'Unassigned'}"`,
        emp.salary || 0,
        emp.status || 'ACTIVE'
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' 
        + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
};

// Export Employees to PDF Report
export const exportToPDF = (employees, filename = 'employees_report.pdf') => {
    if (!employees || employees.length === 0) return;

    const doc = new jsPDF('landscape');
    
    // Header Title
    doc.setFontSize(18);
    doc.text('Employee Management System - Directory Report', 14, 22);
    doc.setFontSize(10);
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

    // Table Data
    const tableColumn = ['ID', 'Name', 'Email', 'Phone', 'Designation', 'Department', 'Salary ($)', 'Status'];
    const tableRows = employees.map(emp => [
        emp.id,
        `${emp.firstName} ${emp.lastName}`,
        emp.email,
        emp.phone || 'N/A',
        emp.designation || 'N/A',
        emp.departmentName || 'Unassigned',
        emp.salary ? `$${Number(emp.salary).toLocaleString()}` : 'N/A',
        emp.status || 'ACTIVE'
    ]);

    doc.autoTable({
        head: [tableColumn],
        body: tableRows,
        startY: 34,
        theme: 'striped',
        headStyles: { fillColor: [41, 128, 185] },
        styles: { fontSize: 9 }
    });

    doc.save(filename);
};
