import { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'

// Sample data for Preferences
const preferences = [
  { id: 1, category: 'General', setting: 'Language', value: 'English', options: ['English', 'Spanish', 'French', 'German'] },
  { id: 2, category: 'General', setting: 'Timezone', value: 'UTC+0', options: ['UTC+0', 'UTC+1', 'UTC+5', 'UTC-5'] },
  { id: 3, category: 'Notifications', setting: 'Email Alerts', value: 'Enabled', options: ['Enabled', 'Disabled'] },
  { id: 4, category: 'Notifications', setting: 'Push Notifications', value: 'Enabled', options: ['Enabled', 'Disabled'] },
  { id: 5, category: 'Security', setting: 'Two-Factor Auth', value: 'Disabled', options: ['Enabled', 'Disabled'] },
  { id: 6, category: 'Security', setting: 'Session Timeout', value: '30 minutes', options: ['15 minutes', '30 minutes', '1 hour', 'Never'] },
  { id: 7, category: 'Display', setting: 'Theme', value: 'Light', options: ['Light', 'Dark', 'Auto'] },
  { id: 8, category: 'Display', setting: 'Items Per Page', value: '10', options: ['5', '10', '25', '50'] }
]

// Sample logs data
const logsData = [
  { id: 1, timestamp: '2024-01-29 10:00:00', level: 'INFO', message: 'User admin logged in successfully' },
  { id: 2, timestamp: '2024-01-29 10:05:00', level: 'INFO', message: 'Service A deployed' },
  { id: 3, timestamp: '2024-01-29 10:15:00', level: 'WARN', message: 'High memory usage detected on Node B' },
  { id: 4, timestamp: '2024-01-29 10:30:00', level: 'INFO', message: 'Configuration updated for Service C' },
  { id: 5, timestamp: '2024-01-29 11:00:00', level: 'ERROR', message: 'Connection failed to external API' },
  { id: 6, timestamp: '2024-01-29 11:15:00', level: 'INFO', message: 'Backup completed successfully' },
  { id: 7, timestamp: '2024-01-29 11:30:00', level: 'INFO', message: 'User role updated for john.doe' },
  { id: 8, timestamp: '2024-01-29 12:00:00', level: 'WARN', message: 'Rate limit approaching for API requests' }
]

function Preferences() {
  const [settings, setSettings] = useState(preferences)
  const [saved, setSaved] = useState(false)

  const handleChange = (id, newValue) => {
    setSettings(settings.map(s => s.id === id ? { ...s, value: newValue } : s))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const categories = [...new Set(settings.map(s => s.category))]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Preferences</h2>
          <p className="text-gray-600 mt-1">Configure system preferences and settings.</p>
        </div>
        <button
          onClick={handleSave}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
        >
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          Settings saved successfully!
        </div>
      )}

      {categories.map(category => (
        <div key={category} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h3 className="font-semibold text-gray-800">{category}</h3>
          </div>
          <div className="divide-y divide-gray-200">
            {settings.filter(s => s.category === category).map(setting => (
              <div key={setting.id} className="px-6 py-4 flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">{setting.setting}</p>
                </div>
                <select
                  value={setting.value}
                  onChange={(e) => handleChange(setting.id, e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  {setting.options.map(option => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function Logs() {
  const [filter, setFilter] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')

  const filteredLogs = logsData.filter(log => {
    const matchesFilter = filter === 'All' || log.level === filter
    const matchesSearch = log.message.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const getLevelColor = (level) => {
    const colors = {
      'INFO': 'bg-blue-100 text-blue-800',
      'WARN': 'bg-yellow-100 text-yellow-800',
      'ERROR': 'bg-red-100 text-red-800',
      'DEBUG': 'bg-gray-100 text-gray-800'
    }
    return colors[level] || 'bg-gray-100 text-gray-800'
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-800">Logs</h2>
        <p className="text-gray-600 mt-1">View system logs and activity.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex-1 min-w-[200px]">
          <input
            type="text"
            placeholder="Search logs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div className="flex gap-2">
          {['All', 'INFO', 'WARN', 'ERROR'].map(level => (
            <button
              key={level}
              onClick={() => setFilter(level)}
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                filter === level
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {level}
            </button>
          ))}
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="divide-y divide-gray-200">
          {filteredLogs.length === 0 ? (
            <div className="px-6 py-8 text-center text-gray-500">
              No logs found matching your criteria.
            </div>
          ) : (
            filteredLogs.map(log => (
              <div key={log.id} className="px-6 py-4 hover:bg-gray-50">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getLevelColor(log.level)}`}>
                      {log.level}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800">{log.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{log.timestamp}</p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="text-sm text-gray-500">
        Showing {filteredLogs.length} of {logsData.length} log entries
      </div>
    </div>
  )
}

function Settings() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="preferences" replace />} />
      <Route path="preferences" element={<Preferences />} />
      <Route path="logs" element={<Logs />} />
    </Routes>
  )
}

export default Settings

