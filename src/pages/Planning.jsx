import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

// Sample data for Route Plan
const routePlanData = [
  { id: 'R001', name: 'North Route', status: 'Active', distance: '245 km', duration: '4h 30m', nodes: 12 },
  { id: 'R002', name: 'South Route', status: 'Active', distance: '180 km', duration: '3h 15m', nodes: 8 },
  { id: 'R003', name: 'East Route', status: 'Pending', distance: '320 km', duration: '5h 45m', nodes: 15 },
  { id: 'R004', name: 'West Route', status: 'Active', distance: '290 km', duration: '5h 00m', nodes: 11 },
  { id: 'R005', name: 'Central Route', status: 'Inactive', distance: '150 km', duration: '2h 30m', nodes: 6 },
  { id: 'R006', name: 'Express Route', status: 'Active', distance: '400 km', duration: '6h 00m', nodes: 18 },
  { id: 'R007', name: 'Coastal Route', status: 'Pending', distance: '350 km', duration: '5h 30m', nodes: 14 },
  { id: 'R008', name: 'Mountain Route', status: 'Active', distance: '275 km', duration: '6h 15m', nodes: 10 }
]

// Sample data for Resource Plan
const resourcePlanData = [
  { id: 'P001', resource: 'Vehicle A', type: 'Truck', capacity: '500 kg', status: 'Available', location: 'Depot 1' },
  { id: 'P002', resource: 'Vehicle B', type: 'Van', capacity: '200 kg', status: 'In Use', location: 'Depot 2' },
  { id: 'P003', resource: 'Driver 1', type: 'Person', capacity: 'N/A', status: 'Available', location: 'HQ' },
  { id: 'P004', resource: 'Vehicle C', type: 'Truck', capacity: '750 kg', status: 'Available', location: 'Depot 1' },
  { id: 'P005', resource: 'Driver 2', type: 'Person', capacity: 'N/A', status: 'On Leave', location: 'Branch 1' },
  { id: 'P006', resource: 'Vehicle D', type: 'Van', capacity: '300 kg', status: 'Maintenance', location: 'Depot 3' },
  { id: 'P007', resource: 'Driver 3', type: 'Person', capacity: 'N/A', status: 'Available', location: 'HQ' },
  { id: 'P008', resource: 'Vehicle E', type: 'Truck', capacity: '1000 kg', status: 'Available', location: 'Depot 2' }
]

const routeColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'name', header: 'Route Name' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const colors = {
        'Active': 'bg-green-100 text-green-800',
        'Pending': 'bg-yellow-100 text-yellow-800',
        'Inactive': 'bg-red-100 text-red-800'
      }
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[value]}`}>{value}</span>
    }
  },
  { key: 'distance', header: 'Distance' },
  { key: 'duration', header: 'Duration' },
  { key: 'nodes', header: 'Nodes' }
]

const resourceColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'resource', header: 'Resource' },
  { key: 'type', header: 'Type' },
  { key: 'capacity', header: 'Capacity' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const colors = {
        'Available': 'bg-green-100 text-green-800',
        'In Use': 'bg-blue-100 text-blue-800',
        'Maintenance': 'bg-red-100 text-red-800',
        'On Leave': 'bg-yellow-100 text-yellow-800'
      }
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[value]}`}>{value}</span>
    }
  },
  { key: 'location', header: 'Location' }
]

function RoutePlan() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Route Plan</h2>
        <p className="text-gray-600 mt-1">Manage and monitor route plans.</p>
      </div>

      <DataTable
        columns={routeColumns}
        data={routePlanData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Route Details: ${selectedItem.name}` : 'Route Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">Route ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Name</p><p className="font-medium">{selectedItem.name}</p></div>
              <div><p className="text-sm text-gray-500">Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedItem.status === 'Active' ? 'bg-green-100 text-green-800' : selectedItem.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'}`}>{selectedItem.status}</span></div>
              <div><p className="text-sm text-gray-500">Distance</p><p className="font-medium">{selectedItem.distance}</p></div>
              <div><p className="text-sm text-gray-500">Duration</p><p className="font-medium">{selectedItem.duration}</p></div>
              <div><p className="text-sm text-gray-500">Nodes</p><p className="font-medium">{selectedItem.nodes}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Edit Route</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Activate</button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">View Map</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function ResourcePlan() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Resource Plan</h2>
        <p className="text-gray-600 mt-1">Manage and monitor resource allocation.</p>
      </div>

      <DataTable
        columns={resourceColumns}
        data={resourcePlanData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Resource Details: ${selectedItem.resource}` : 'Resource Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">Resource ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Name</p><p className="font-medium">{selectedItem.resource}</p></div>
              <div><p className="text-sm text-gray-500">Type</p><p className="font-medium">{selectedItem.type}</p></div>
              <div><p className="text-sm text-gray-500">Capacity</p><p className="font-medium">{selectedItem.capacity}</p></div>
              <div><p className="text-sm text-gray-500">Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedItem.status === 'Available' ? 'bg-green-100 text-green-800' : selectedItem.status === 'In Use' ? 'bg-blue-100 text-blue-800' : selectedItem.status === 'Maintenance' ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}`}>{selectedItem.status}</span></div>
              <div><p className="text-sm text-gray-500">Location</p><p className="font-medium">{selectedItem.location}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Edit</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Assign</button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">History</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function Planning() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="routePlan" replace />} />
      <Route path="routePlan" element={<RoutePlan />} />
      <Route path="resourcePlan" element={<ResourcePlan />} />
    </Routes>
  )
}

export default Planning

