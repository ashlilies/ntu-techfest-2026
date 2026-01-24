import { Search, MapPin, Briefcase, DollarSign, SlidersHorizontal, Building2, Users, Clock, Award } from 'lucide-react';
import { useState } from 'react';

export interface FilterOptions {
  search: string;
  location: string;
  jobType: string;
  salaryRange: string;
  minCompatibility: number;
  minHireChance: number;
  minInterestMatch: number;
  experienceLevel: string;
  companySize: string;
  remote: string;
  postedWithin: string;
}

interface SearchFiltersProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export function SearchFilters({ filters, onFilterChange }: SearchFiltersProps) {
  const [showAdvanced, setShowAdvanced] = useState(false);

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-lg text-gray-900">Find Your Perfect Role</h3>
        <button
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-[#F59E0B] transition-colors"
        >
          <SlidersHorizontal className="w-4 h-4" />
          {showAdvanced ? 'Hide' : 'Show'} Advanced Filters
        </button>
      </div>

      {/* Main Search Bar */}
      <div className="relative mb-4">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Job title, keywords, skills, or company"
          value={filters.search}
          onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
          className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none"
        />
      </div>

      {/* Quick Filters Row 1 */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Location"
            value={filters.location}
            onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm"
          />
        </div>

        <div className="relative">
          <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filters.jobType}
            onChange={(e) => onFilterChange({ ...filters, jobType: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none"
          >
            <option value="">All Job Types</option>
            <option value="full-time">Full-time</option>
            <option value="part-time">Part-time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
            <option value="temporary">Temporary</option>
          </select>
        </div>

        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filters.salaryRange}
            onChange={(e) => onFilterChange({ ...filters, salaryRange: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none"
          >
            <option value="">Any Salary</option>
            <option value="0-3k">$0 - $3k/month</option>
            <option value="3k-5k">$3k - $5k/month</option>
            <option value="5k-7k">$5k - $7k/month</option>
            <option value="7k-10k">$7k - $10k/month</option>
            <option value="10k-15k">$10k - $15k/month</option>
            <option value="15k+">$15k+/month</option>
          </select>
        </div>

        <div className="relative">
          <Award className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <select
            value={filters.experienceLevel}
            onChange={(e) => onFilterChange({ ...filters, experienceLevel: e.target.value })}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none"
          >
            <option value="">Experience Level</option>
            <option value="entry">Entry Level</option>
            <option value="junior">Junior (1-3 yrs)</option>
            <option value="mid">Mid-Level (3-5 yrs)</option>
            <option value="senior">Senior (5+ yrs)</option>
            <option value="lead">Lead/Principal</option>
          </select>
        </div>
      </div>

      {/* Advanced Filters */}
      {showAdvanced && (
        <div className="mt-4 p-4 bg-gradient-to-r from-[#FFF9E6] to-[#FFE4E6] rounded-lg border border-[#FED7AA]">
          <h4 className="font-medium text-gray-900 mb-4">Advanced Filters</h4>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              {/* Compatibility Score */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Compatibility: {filters.minCompatibility}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={filters.minCompatibility}
                  onChange={(e) => onFilterChange({ ...filters, minCompatibility: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FFD93D]"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Hire Chance */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Hire Chance: {filters.minHireChance}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={filters.minHireChance}
                  onChange={(e) => onFilterChange({ ...filters, minHireChance: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#FF6B9D]"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>

              {/* Interest Match */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Interest Match: {filters.minInterestMatch}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={filters.minInterestMatch}
                  onChange={(e) => onFilterChange({ ...filters, minInterestMatch: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#F59E0B]"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0%</span>
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Company Size */}
              <div className="relative">
                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filters.companySize}
                  onChange={(e) => onFilterChange({ ...filters, companySize: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none bg-white"
                >
                  <option value="">Any Company Size</option>
                  <option value="startup">Startup (1-50)</option>
                  <option value="small">Small (51-200)</option>
                  <option value="medium">Medium (201-1000)</option>
                  <option value="large">Large (1001-10000)</option>
                  <option value="enterprise">Enterprise (10000+)</option>
                </select>
              </div>

              {/* Remote Options */}
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filters.remote}
                  onChange={(e) => onFilterChange({ ...filters, remote: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none bg-white"
                >
                  <option value="">Any Work Setting</option>
                  <option value="remote">Remote</option>
                  <option value="hybrid">Hybrid</option>
                  <option value="onsite">On-site</option>
                </select>
              </div>

              {/* Posted Within */}
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <select
                  value={filters.postedWithin}
                  onChange={(e) => onFilterChange({ ...filters, postedWithin: e.target.value })}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#FFD93D] focus:border-transparent outline-none text-sm appearance-none bg-white"
                >
                  <option value="">Any Time</option>
                  <option value="24h">Last 24 hours</option>
                  <option value="3d">Last 3 days</option>
                  <option value="7d">Last week</option>
                  <option value="14d">Last 2 weeks</option>
                  <option value="30d">Last month</option>
                </select>
              </div>
            </div>
          </div>

          {/* Clear Filters */}
          <div className="mt-4 pt-4 border-t border-[#FED7AA]">
            <button
              onClick={() => onFilterChange({
                search: '',
                location: '',
                jobType: '',
                salaryRange: '',
                minCompatibility: 0,
                minHireChance: 0,
                minInterestMatch: 0,
                experienceLevel: '',
                companySize: '',
                remote: '',
                postedWithin: '',
              })}
              className="text-sm text-gray-600 hover:text-gray-900 font-medium"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}

      {/* Search Button */}
      <button className="w-full mt-4 py-3 bg-gradient-to-r from-[#FFD93D] to-[#FF6B9D] text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium">
        Search Jobs
      </button>

      {/* Active Filters Display */}
      {(filters.search || filters.location || filters.jobType || filters.salaryRange || 
        filters.minCompatibility > 0 || filters.minHireChance > 0 || filters.minInterestMatch > 0) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {filters.search && (
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center gap-1">
              Search: {filters.search}
              <button onClick={() => onFilterChange({ ...filters, search: '' })} className="hover:text-gray-900">×</button>
            </span>
          )}
          {filters.location && (
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center gap-1">
              {filters.location}
              <button onClick={() => onFilterChange({ ...filters, location: '' })} className="hover:text-gray-900">×</button>
            </span>
          )}
          {filters.jobType && (
            <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs flex items-center gap-1">
              {filters.jobType}
              <button onClick={() => onFilterChange({ ...filters, jobType: '' })} className="hover:text-gray-900">×</button>
            </span>
          )}
          {filters.minCompatibility > 0 && (
            <span className="px-3 py-1 bg-[#FFF4E6] text-[#F59E0B] rounded-full text-xs flex items-center gap-1">
              Match: {filters.minCompatibility}%+
              <button onClick={() => onFilterChange({ ...filters, minCompatibility: 0 })} className="hover:text-[#D97706]">×</button>
            </span>
          )}
          {filters.minHireChance > 0 && (
            <span className="px-3 py-1 bg-[#FFE4E6] text-[#FF6B9D] rounded-full text-xs flex items-center gap-1">
              Hire: {filters.minHireChance}%+
              <button onClick={() => onFilterChange({ ...filters, minHireChance: 0 })} className="hover:text-[#E11D48]">×</button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
