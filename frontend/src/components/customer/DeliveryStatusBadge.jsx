import React from 'react';
import clsx from 'clsx';

const DeliveryStatusBadge = ({ status }) => {
    const styles = {
        Delivered: 'bg-green-100 text-green-800 border-green-200',
        Processing: 'bg-yellow-100 text-yellow-800 border-yellow-200',
        Received: 'bg-blue-100 text-blue-800 border-blue-200',
        Cancelled: 'bg-red-100 text-red-800 border-red-200',
        Pending: 'bg-gray-100 text-gray-800 border-gray-200',
    };

    return (
        <span className={clsx(
            "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
            styles[status] || styles.Pending
        )}>
            {status}
        </span>
    );
};

export default DeliveryStatusBadge;
