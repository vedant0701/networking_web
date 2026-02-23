import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import DataTable from '../components/DataTable'
import Modal from '../components/Modal'

// Sample data for AI Engine
const aiEngineData = [
  { id: 'AI001', model: 'Prediction Model v2.1', status: 'Training', accuracy: '94.2%', lastRun: '2 hours ago', dataSize: '1.2 GB' },
  { id: 'AI002', model: 'Classification Model v1.5', status: 'Active', accuracy: '89.7%', lastRun: '1 day ago', dataSize: '800 MB' },
  { id: 'AI003', model: 'Anomaly Detection v3.0', status: 'Active', accuracy: '96.5%', lastRun: '3 hours ago', dataSize: '2.1 GB' },
  { id: 'AI004', model: 'NLP Processor v2.0', status: 'Paused', accuracy: '91.3%', lastRun: '5 days ago', dataSize: '1.5 GB' },
  { id: 'AI005', model: 'Image Recognition v1.8', status: 'Active', accuracy: '97.1%', lastRun: '12 hours ago', dataSize: '3.2 GB' },
  { id: 'AI006', model: 'Recommendation Engine v2.3', status: 'Training', accuracy: '92.8%', lastRun: '6 hours ago', dataSize: '900 MB' }
]

// Sample data for Data Pipeline
const dataPipelineData = [
  { id: 'DP001', pipeline: 'ETL Pipeline Alpha', status: 'Running', records: '1.2M', throughput: '500/sec', lastSync: '5 min ago', errors: 0 },
  { id: 'DP002', pipeline: 'Stream Processor Beta', status: 'Running', records: '850K', throughput: '1200/sec', lastSync: '1 min ago', errors: 2 },
  { id: 'DP003', pipeline: 'Batch Job Gamma', status: 'Completed', records: '2.5M', throughput: 'N/A', lastSync: '2 hours ago', errors: 0 },
  { id: 'DP004', pipeline: 'Data Sync Delta', status: 'Failed', records: '45K', throughput: '200/sec', lastSync: '30 min ago', errors: 15 },
  { id: 'DP005', pipeline: 'Real-time Ingest', status: 'Running', records: '3.8M', throughput: '2500/sec', lastSync: 'Real-time', errors: 1 },
  { id: 'DP006', pipeline: 'Archive Pipeline', status: 'Idle', records: '500K', throughput: '50/sec', lastSync: '1 day ago', errors: 0 }
]

const aiColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'model', header: 'Model Name' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const colors = {
        'Active': 'bg-green-100 text-green-800',
        'Training': 'bg-blue-100 text-blue-800',
        'Paused': 'bg-yellow-100 text-yellow-800',
        'Error': 'bg-red-100 text-red-800'
      }
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[value]}`}>{value}</span>
    }
  },
  { key: 'accuracy', header: 'Accuracy' },
  { key: 'lastRun', header: 'Last Run' },
  { key: 'dataSize', header: 'Data Size' }
]

const pipelineColumns = [
  { key: 'id', header: 'ID', render: (value) => <span className="font-mono text-blue-600">{value}</span> },
  { key: 'pipeline', header: 'Pipeline Name' },
  { 
    key: 'status', 
    header: 'Status',
    render: (value) => {
      const colors = {
        'Running': 'bg-green-100 text-green-800',
        'Completed': 'bg-blue-100 text-blue-800',
        'Failed': 'bg-red-100 text-red-800',
        'Idle': 'bg-gray-100 text-gray-800'
      }
      return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[value]}`}>{value}</span>
    }
  },
  { key: 'records', header: 'Records' },
  { key: 'throughput', header: 'Throughput' },
  { key: 'lastSync', header: 'Last Sync' },
  { 
    key: 'errors', 
    header: 'Errors',
    render: (value) => (
      <span className={value > 0 ? 'text-red-600 font-medium' : 'text-green-600'}>
        {value}
      </span>
    )
  }
]

function AIEngine() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">AI Engine</h2>
        <p className="text-gray-600 mt-1">Manage and monitor AI models.</p>
      </div>

      <DataTable
        columns={aiColumns}
        data={aiEngineData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Model Details: ${selectedItem.model}` : 'Model Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">Model ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Model Name</p><p className="font-medium">{selectedItem.model}</p></div>
              <div><p className="text-sm text-gray-500">Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedItem.status === 'Active' ? 'bg-green-100 text-green-800' : selectedItem.status === 'Training' ? 'bg-blue-100 text-blue-800' : 'bg-yellow-100 text-yellow-800'}`}>{selectedItem.status}</span></div>
              <div><p className="text-sm text-gray-500">Accuracy</p><p className="font-medium text-green-600">{selectedItem.accuracy}</p></div>
              <div><p className="text-sm text-gray-500">Last Run</p><p className="font-medium">{selectedItem.lastRun}</p></div>
              <div><p className="text-sm text-gray-500">Data Size</p><p className="font-medium">{selectedItem.dataSize}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Retrain</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Deploy</button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">View Logs</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function DataPipeline() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)

  const handleRowClick = (row) => {
    setSelectedItem(row)
    setModalOpen(true)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Data Pipeline</h2>
        <p className="text-gray-600 mt-1">Manage and monitor data pipelines.</p>
      </div>

      <DataTable
        columns={pipelineColumns}
        data={dataPipelineData}
        onRowClick={handleRowClick}
        pagination={true}
        pageSize={5}
      />

      <Modal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={selectedItem ? `Pipeline Details: ${selectedItem.pipeline}` : 'Pipeline Details'}
      >
        {selectedItem && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-500">Pipeline ID</p><p className="font-medium">{selectedItem.id}</p></div>
              <div><p className="text-sm text-gray-500">Pipeline Name</p><p className="font-medium">{selectedItem.pipeline}</p></div>
              <div><p className="text-sm text-gray-500">Status</p><span className={`px-2 py-1 rounded-full text-xs font-medium ${selectedItem.status === 'Running' ? 'bg-green-100 text-green-800' : selectedItem.status === 'Completed' ? 'bg-blue-100 text-blue-800' : selectedItem.status === 'Failed' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>{selectedItem.status}</span></div>
              <div><p className="text-sm text-gray-500">Records</p><p className="font-medium">{selectedItem.records}</p></div>
              <div><p className="text-sm text-gray-500">Throughput</p><p className="font-medium">{selectedItem.throughput}</p></div>
              <div><p className="text-sm text-gray-500">Last Sync</p><p className="font-medium">{selectedItem.lastSync}</p></div>
              <div><p className="text-sm text-gray-500">Errors</p><p className={`font-medium ${selectedItem.errors > 0 ? 'text-red-600' : 'text-green-600'}`}>{selectedItem.errors}</p></div>
            </div>
            <div className="flex gap-3 pt-4 border-t border-gray-200">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">Restart</button>
              <button className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Pause</button>
              <button className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700">View Logs</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

function Technologies() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="aiEngine" replace />} />
      <Route path="aiEngine" element={<AIEngine />} />
      <Route path="dataPipeline" element={<DataPipeline />} />
    </Routes>
  )
}

export default Technologies

