import React,{useState , useCallback, useEffect, useMemo} from 'react'
import axios from 'axios';
import {
    Menu,
    X,
    MapPin,
    Building,
    Filter,
    Layers,
    Loader2
} from 'lucide-react';
import GoogleMapsContainer from '../components/GoogleMapsContainer';
import axiosInstance from '../lib/axios';
import toast from 'react-hot-toast';

const mockData = {
    districts: [
        "Jaipur", "Barmer"
    ]
};


const Sidebar = () => {
    const [selectedDistrict, setSelectedDistrict] = useState(null);
    const [selectedBlock, setSelectedBlock] = useState(null);
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const [blocks, setBlocks] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [markingLocations, setMarkingLocations] = useState([]);

    const fetchBlocksData = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await axiosInstance.get('/get-blocks');
      const data = response.data;
      setBlocks(data);
    } catch (err) {
      console.log('Error fetching blocks data:', err.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleDistrictChange = useCallback((district) => {
    setSelectedDistrict(district);
    setSelectedBlock(null); // Reset block when district changes
  }, []);

  const handleBlockChange = useCallback((e) => {
    setSelectedBlock(e.target.value);
  }, []);

  const handleGetLocations = useCallback(async () => {
    try {
      const response = await axiosInstance.post("/get-data", {
        district: selectedDistrict,
        block: selectedBlock
      });
      let array_of_locations = [];
      array_of_locations = response.data[0].locations;
      setMarkingLocations(array_of_locations);
    } catch (error) {
      setMarkingLocations([]);
      if (!error.response) return toast.error("Network Error");
      toast.error("Data Not Found");
      console.log("Error in handle get data", error.message);
      console.log(selectedDistrict, selectedBlock);
    }
  }, [selectedDistrict, selectedBlock]);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed(prev => !prev);
  }, []);

  const handleDistrictSelect = useCallback((e) => {
    const district = e.target.value;
    handleDistrictChange(district || null);
  }, [handleDistrictChange]);

  useEffect(() => {
    fetchBlocksData();
  }, [fetchBlocksData]);

  // Memoize filtered blocks to prevent recalculation
  const filteredBlocks = useMemo(() => {
    if (!selectedDistrict) return [];
    return blocks
      .filter(d => d.district === selectedDistrict)
      .flatMap(d => d.blocks);
  }, [blocks, selectedDistrict]);

  // Memoize sidebar width class to prevent string recreation
  const sidebarClass = useMemo(() => {
    return `bg-white shadow-lg border-r border-gray-200 transition-all duration-300 ${
      sidebarCollapsed ? 'w-16' : 'w-80'
    }`;
  }, [sidebarCollapsed]);

    return (
        <div className="flex h-[calc(100vh-64px)]">
            {/* Sidebar */}
            <div className={sidebarClass}>
                {/* Sidebar Header */}
                <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                    {!sidebarCollapsed && (
                        <div>
                            <h2 className="text-lg font-semibold text-gray-900">Location Filter</h2>
                            <p className="text-sm text-gray-600">Select districts and blocks</p>
                        </div>
                    )}

                    <button
                        onClick={toggleSidebar}
                        className="p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200"
                    >
                        {sidebarCollapsed ? <Menu className="w-5 h-5" /> : <X className="w-5 h-5" />}
                    </button>
                </div>

                {!sidebarCollapsed && (
                    <div className="p-4 space-y-6">
                        {/* Loading State */}
                        {isLoading && (
                            <div className="flex items-center justify-center py-8">
                                <Loader2 className="w-6 h-6 animate-spin text-purple-600 mr-2" />
                                <span className="text-gray-600">Loading blocks data...</span>
                            </div>
                        )}

                        {/* District Selection */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                                <Building className="w-4 h-4 mr-2" />
                                Select District
                            </label>
                            <select
                                value={selectedDistrict || ''}
                                onChange={handleDistrictSelect}
                                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:bg-blue-100"
                            >
                                <option value="">Choose a District...</option>
                                {mockData.districts.map((district, index) => (
                                    <option key={index} value={district}>
                                        {district}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Block Selection */}
                        {selectedDistrict && (
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 flex items-center">
                                    <MapPin className="w-4 h-4 mr-2" />
                                    Select Blocks
                                </label>

                                <div className="max-h-60 overflow-y-auto space-y-2">
                                    <select
                                        value={selectedBlock || ''}
                                        onChange={handleBlockChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:bg-blue-100"
                                    >
                                        <option value="">Choose a Block...</option>
                                        {filteredBlocks.map((block, index) => (
                                            <option key={index} value={block}>{block}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        <div className='p-5'>
                            <button
                                onClick={handleGetLocations}
                                className='px-4 py-2 rounded bg-green-500 text-white hover:bg-green-600 transition-colors'
                            >
                                Get Data
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Main Content - Google Maps */}
            <div className='w-full h-full'>
                <GoogleMapsContainer
                    locations={markingLocations}
                    selectedDistrict={selectedDistrict}
                />
            </div>
        </div>

    )
}

export default Sidebar