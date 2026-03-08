import React from 'react';
import useBranchStore from '../../store/branchStore';
import useAuthStore from '../../store/authStore';
import { Building2, ChevronDown } from 'lucide-react';

const BranchSelector = () => {
    const { branches, selectedBranch, setBranch, viewMode, setViewMode } = useBranchStore();
    const { user } = useAuthStore();

    // If user is not admin, they can only see their assigned branch
    const isAdmin = user?.role === 'ADMIN';
    const availableBranches = isAdmin
        ? branches.filter(b => b.status === 'active')
        : branches.filter(b => b.id === user?.branchId && b.status === 'active');

    const currentBranch = branches.find(b => b.id === selectedBranch);

    return (
        <div className="flex items-center gap-3">
            {/* Branch Selector */}
            <div className="relative">
                <div className="flex items-center gap-2 bg-[#FFF8E1] border-2 border-[#F5E6B3] rounded-lg px-3 py-2 min-w-[200px]">
                    <Building2 className="w-4 h-4 text-[#1B5E20]" />
                    <select
                        value={selectedBranch}
                        onChange={(e) => setBranch(e.target.value)}
                        disabled={!isAdmin && availableBranches.length === 1}
                        className="flex-1 bg-transparent text-sm font-bold text-[#1B5E20] outline-none cursor-pointer disabled:cursor-not-allowed"
                    >
                        {availableBranches.map((branch) => (
                            <option key={branch.id} value={branch.id}>
                                {branch.name}
                            </option>
                        ))}
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#1B5E20]" />
                </div>
                {currentBranch && (
                    <div className="absolute top-full left-0 mt-1 text-xs text-[#5F6F73] whitespace-nowrap">
                        Manager: {currentBranch.manager}
                    </div>
                )}
            </div>

            {/* Admin View Mode Toggle */}
            {isAdmin && (
                <div className="flex items-center gap-1 bg-white border-2 border-[#F5E6B3] rounded-lg p-1">
                    <button
                        onClick={() => setViewMode('single')}
                        className={`px-3 py-1 text-xs font-bold rounded transition-all ${viewMode === 'single'
                                ? 'bg-[#1B5E20] text-white'
                                : 'text-[#1B5E20] hover:bg-[#FFF8E1]'
                            }`}
                    >
                        Single Branch
                    </button>
                    <button
                        onClick={() => setViewMode('all')}
                        className={`px-3 py-1 text-xs font-bold rounded transition-all ${viewMode === 'all'
                                ? 'bg-[#FBC02D] text-[#1B5E20]'
                                : 'text-[#1B5E20] hover:bg-[#FFF8E1]'
                            }`}
                    >
                        All Branches
                    </button>
                </div>
            )}
        </div>
    );
};

export default BranchSelector;
