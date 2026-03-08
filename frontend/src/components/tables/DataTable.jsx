import React from 'react';
import { Edit, Trash2 } from 'lucide-react';
import Button from '../ui/Button';

const DataTable = ({ columns, data, onEdit, onDelete, keyField = 'id' }) => {
    if (!data || data.length === 0) {
        return <div className="p-8 text-center text-gray-500">No data available</div>;
    }

    return (
        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
            <table className="min-w-full divide-y divide-gray-200 bg-white">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((col) => (
                            <th
                                key={col.key}
                                className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider text-gray-500"
                            >
                                {col.label}
                            </th>
                        ))}
                        {(onEdit || onDelete) && (
                            <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider text-gray-500">
                                Actions
                            </th>
                        )}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {data.map((row, rowIndex) => (
                        <tr key={row[keyField] || rowIndex} className="hover:bg-gray-50 transition-colors">
                            {columns.map((col) => (
                                <td key={col.key} className="whitespace-nowrap px-6 py-4 text-sm text-gray-900">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                            {(onEdit || onDelete) && (
                                <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium space-x-2">
                                    {onEdit && (
                                        <button
                                            onClick={() => onEdit(row)}
                                            className="text-blue-600 hover:text-blue-900 transition-colors p-1"
                                        >
                                            <Edit className="h-4 w-4" />
                                        </button>
                                    )}
                                    {onDelete && (
                                        <button
                                            onClick={() => onDelete(row)}
                                            className="text-red-600 hover:text-red-900 transition-colors p-1"
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    )}
                                </td>
                            )}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;
