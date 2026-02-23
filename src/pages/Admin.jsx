import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

// Sample data for Users
const usersData = [
  { id: 'U001', username: 'admin', email: 'admin@somadi.com', role: 'Administrator', status: 'Active', lastLogin: '2 hours ago' },
  { id: 'U002', username: 'john.doe', email: 'john@somadi.com', role: 'Developer', status: 'Active', lastLogin: '1 day ago' },
  { id: 'U003', username: 'jane.smith', email: 'jane@somadi.com', role: 'Manager', status: 'Active', lastLogin: '3 hours ago' },
  { id: 'U004', username: 'mike.wilson', email: 'mike@somadi.com', role: 'Viewer', status: 'Inactive', lastLogin: '1 week ago' },
  { id: 'U005', username: 'sarah.jones', email: 'sarah@somadi.com', role: 'Developer', status: 'Active', lastLogin: '5 hours ago' },
  { id: 'U006', username: 'tom.brown', email: 'tom@somadi.com', role: 'Operator', status: 'Active', lastLogin: '2 days ago' }
]

// Sample data for Roles
const rolesData = [
  { id: 'R001', name: 'Administrator', permissions: 'Full Access', users: 1, description: 'Complete system access' },
  { id: 'R002', name: 'Developer', permissions: 'Read/Write', users: 4, description: 'Can modify system configuration' },
  { id: 'R003', name: 'Manager', permissions: 'Read/Write', users: 2, description: 'Can manage resources' },
  { id: 'R004', name: 'Operator', permissions: 'Read Only', users: 5, description: 'Can view and monitor' },
  { id: 'R005', name: 'Viewer', permissions: 'Read Only', users: 10, description: 'Basic view access' }
]

const userColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'username', header: 'Username' },
  { key: 'email', header: 'Email' },
  { key: 'role', header: 'Role' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const colors = {
        'Active': 'bg-green-100 text-green-800',
        'Inactive': 'bg-gray-100 text-gray-800'
      }
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[value]}`}>{value}</span>
    }
  },
  { key: 'lastLogin', header: 'Last Login' }
]

const roleColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'name', header: 'Role Name' },
  { key: 'permissions', header: 'Permissions' },
  { 
    key: 'users', 
    header: 'Users',
    render: (value) => <span className="font-medium">{value}</span>
  },
  { key: 'description', header: 'Description' }
]

function Users() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Users</h2>
        <p className="text-gray-600 mt-1">Manage system users and their access.</p>
      </div>

      <DataTable
        columns={userColumns}
        data={usersData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `User Details: ${selectedItem.username}` : 'User Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">User ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Username</p><p className="font-medium">{selectedItem.username}</p></div>
              <div><p className="text-sm text-gray-500">Email</p><p className="font-medium">{selectedItem.email}</p></div>
              <div><p className="text-sm text-gray-500">Role</p><p className="font-medium">{selectedItem.role}</p></div>
              <div><p className="text-sm text-gray-500">Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedItem.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>{selectedItem.status}</span></div>
              <div><p className="text-sm text-gray-500">Last Login</p><p className="font-medium">{selectedItem.lastLogin}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Edit User</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Reset Password</button>
              <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Deactivate</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function Roles() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Roles</h2>
        <p className="text-gray-600 mt-1">Manage user roles and permissions.</p>
      </div>

      <DataTable
        columns={roleColumns}
        data={rolesData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Role Details: ${selectedItem.name}` : 'Role Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">Role ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Role Name</p><p className="font-medium">{selectedItem.name}</p></div>
              <div><p className="text-sm text-gray-500">Permissions</p><p className="font-medium">{selectedItem.permissions}</p></div>
              <div><p className="text-sm text-gray-500">Users Assigned</p><p className="font-medium">{selectedItem.users}</p></div>
              <div><p className="text-sm text-gray-500">Description</p><p className="font-medium">{selectedItem.description}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Edit Role</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Add Users</button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">View Permissions</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function Admin() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="users" replace />} />
      <Route path="users" element={<Users />} />
      <Route path="roles" element={<Roles />} />
    </Routes>
  )
}

export default Admin

