// PlaylistCard.jsx
import React from 'react';
import { useNavigate } from 'react-router';

const PlaylistCard = ({ playlist, onShow, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (onDelete && window.confirm(`Delete "${playlist.name}"?`)) {
      onDelete(playlist);
    }
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(playlist);
    }
  };

  const handleShow = () => {
    if (onShow) {
      onShow(playlist);
    }
  };
  const navigate = useNavigate();
  return (
    <div className="col-span-2 bg-white rounded-lg border border-gray-200 shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{playlist.name}</h3>
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${playlist.status === 'active'
          ? 'bg-green-100 text-green-800'
          : 'bg-red-100 text-red-800'
          }`}>
          {playlist.status}
        </span>
      </div>
      <p className="text-gray-600 mb-4">{playlist.description || 'No description'}</p>
      <div className="flex items-center text-sm text-gray-500 mb-2">
        <span className="font-medium">User:</span> {playlist.username}
      </div>
      <div className="flex items-center text-sm text-gray-500">
        <span className="font-medium">Public:</span> {playlist.isPublic ? 'Yes' : 'No'}
      </div>
      {playlist.isPublic && (
        <div className="mt-2 text-xs text-gray-400">PIN: {playlist.pinCode}</div>
      )}
      {/* Actions Footer */}
      <div className="flex justify-end space-x-2 mt-6 pt-4 border-t border-gray-100">
        <button
          onClick={() => navigate(`/playlists/${playlist.id}`)}
          className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
        >
          Show
        </button>
        <button
          onClick={handleEdit}
          className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-yellow-100 hover:bg-yellow-200 rounded-md focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 transition-colors"
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          className="px-3 py-1.5 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default PlaylistCard;

