import React from 'react';
import FullscreenLayout from '../../components/layout/FullscreenLayout';
import PurchaseEntry from './PurchaseEntry';

const PurchaseEntryFullscreen = () => {
    return (
        <FullscreenLayout title="Purchase Entry">
            <PurchaseEntry />
        </FullscreenLayout>
    );
};

export default PurchaseEntryFullscreen;
