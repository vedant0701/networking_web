import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

// Sample data
const servicesData = [
  { id: 101, name: 'Service A', status: 'Active', owner: 'Admin', lastUpdated: '12 Jan 2024', type: 'API' },
  { id: 102, name: 'Service B', status: 'Pending', owner: 'John', lastUpdated: '15 Jan 2024', type: 'Web' },
  { id: 103, name: 'Service C', status: 'Active', owner: 'Jane', lastUpdated: '18 Jan 2024', type: 'Batch' },
  { id: 104, name: 'Service D', status: 'Inactive', owner: 'Mike', lastUpdated: '20 Jan 2024', type: 'API' },
  { id: 105, name: 'Service E', status: 'Active', owner: 'Sarah', lastUpdated: '22 Jan 2024', type: 'Web' },
  { id: 106, name: 'Service F', status: 'Pending', owner: 'Tom', lastUpdated: '25 Jan 2024', type: 'Stream' },
  { id: 107, name: 'Service G', status: 'Active', owner: 'Admin', lastUpdated: '26 Jan 2024', type: 'API' },
  { id: 108, name: 'Service H', status: 'Active', owner: 'Lisa', lastUpdated: '27 Jan 2024', type: 'Web' },
  { id: 109, name: 'Service I', status: 'Inactive', owner: 'Bob', lastUpdated: '28 Jan 2024', type: 'Batch' },
  { id: 110, name: 'Service J', status: 'Active', owner: 'Alice', lastUpdated: '29 Jan 2024', type: 'API' }
]

const columns = [
  { 
    key: 'id', 
    header: 'ID',
    render: (value) => <span className="font-mono text-blue-600">#{value}</span>
  },
  { key: 'name', header: 'Name' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const statusColors = {
        'Active': 'bg-green-100 text-green-800',
        'Pending': 'bg-yellow-100 text-yellow-800',
        'Inactive': 'bg-red-100 text-red-800'
      }
      return (
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[value] || 'bg-gray-100 text-gray-800'}`}>
          {value}
        </span>
      )
    }
  },
  { key: 'owner', header: 'Owner' },
  { key: 'lastUpdated', header: 'Last Updated' }
]

function Services() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [actionMessage, setActionMessage] = useState('')

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  const handleAction = (action) => {
    setActionMessage(`${action} action performed on ${selectedItem.name}`)
    setTimeout(() => setActionMessage(''), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">Services</h1>
        <p className="text-gray-600 mt-1">Manage and monitor your services.</p>
      </div>

      {/* Action Message */}
      {actionMessage && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {actionMessage}
        </div>
      )}

      {/* Data Table */}
      <DataTable
        columns={columns}
        data={servicesData}
        onRowClick={handleRowClick}
        sortable={true}
        pagination={true}
        pageSize={5}
      />

      {/* Detail Modal */}
      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Node Details: ${selectedItem.name}` : 'Node Details'}
      >
        {selectedItem && (
          <div className="space-y-6">
            {/* Basic Info */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">ID</p>
                <p className="font-medium text-gray-800">#{selectedItem.id}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Name</p>
                <p className="font-medium text-gray-800">{selectedItem.name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  selectedItem.status === 'Active' ? 'bg-green-100 text-green-800' :
                  selectedItem.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {selectedItem.status}
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500">Type</p>
                <p className="font-medium text-gray-800">{selectedItem.type}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Owner</p>
                <p className="font-medium text-gray-800">{selectedItem.owner}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Last Updated</p>
                <p className="font-medium text-gray-800">{selectedItem.lastUpdated}</p>
              </div>
            </div>

            {/* Configuration */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Configuration</h4>
              <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                <div className="flex justify-between">
                  <span className="text-gray-600">Parameter A</span>
                  <span className="font-medium text-gray-800">Enabled</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Parameter B</span>
                  <span className="font-medium text-gray-800">256</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Parameter C</span>
                  <span className="font-medium text-gray-800">True</span>
                </div>
              </div>
            </div>

            {/* Logs */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Logs</h4>
              <div className="bg-gray-50 rounded-lg p-4 font-mono text-sm max-h-40 overflow-y-auto">
                <p className="text-gray-600">[2024-01-29 10:00:00] Service started</p>
                <p className="text-gray-600">[2024-01-29 10:05:00] Health check passed</p>
                <p className="text-gray-600">[2024-01-29 10:10:00] Config updated</p>
                <p className="text-gray-600">[2024-01-29 10:15:00] Processing request</p>
              </div>
            </div>

            {/* Verification Status */}
            <div>
              <h4 className="font-semibold text-gray-800 mb-3">Verification</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✔</span>
                  <span className="text-gray-700">Data Integrity: PASS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-green-600">✔</span>
                  <span className="text-gray-700">Sync Status: PASS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-yellow-600">✖</span>
                  <span className="text-gray-700">Security Audit: Pending</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-gray-200">
              <button
                onClick={() => handleAction('Approve')}
                className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                Approve
              </button>
              <button
                onClick={() => handleAction('Reject')}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
              >
                Reject
              </button>
              <button
                onClick={() => handleAction('Refresh')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Refresh
              </button>
              <button
                onClick={() => handleAction('Validate')}
                className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
              >
                Validate
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default Services

