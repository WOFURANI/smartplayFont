// pages/PlaylistShow.jsx
import React, { useState, useEffect } from 'react';

import { apiGetPlaylistById } from '@/services/PlaylistService';
import Cookies from 'js-cookie';
import { useNavigate, useParams } from 'react-router';

const PlaylistShow = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [playlist, setPlaylist] = useState(null);
    const [loading, setLoading] = useState(true);
    const [pinCode, setPinCode] = useState('');
    const [showPinModal, setShowPinModal] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPlaylist();
    }, [id]);

    const fetchPlaylist = async (pin = null) => {
        try {
            setLoading(true);
            setError('');
            const params = pin ? { pinCode: pin } : {};
            const response = await apiGetPlaylistById(id, Cookies.get('token'));
            setPlaylist(response.playlist || response);
        } catch (error) {
            console.error('Failed to fetch playlist:', error);
            if (error.response?.status === 403) {
                if (error.response?.data?.msg?.includes('PIN')) {
                    setShowPinModal(true);
                } else {
                    setError('Access denied to this playlist');
                }
            } else {
                setError(error.response?.data?.msg || 'Failed to load playlist');
            }
        } finally {
            setLoading(false);
        }
    };

    const handlePinSubmit = (e) => {
        e.preventDefault();
        fetchPlaylist(pinCode);
        setShowPinModal(false);
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading playlist...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <svg className="mx-auto h-12 w-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <h3 className="mt-2 text-xl font-medium text-gray-900">{error}</h3>
                    <button
                        onClick={() => navigate('/playlists')}
                        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                        Back to Playlists
                    </button>
                </div>
            </div>
        );
    }

    if (!playlist) return null;

    return (
        <div className="min-h-screen bg-gray-50 py-8 px-4">
            <div className="max-w-6xl mx-auto">
                {/* Header Section */}
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                            <button
                                onClick={() => navigate(-1)}
                                className="text-gray-600 hover:text-gray-900 mb-4 flex items-center"
                            >
                                <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                </svg>
                                Back
                            </button>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">{playlist.name}</h1>
                            <p className="text-gray-600">{playlist.description || 'No description provided'}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${playlist.status === 'active'
                                ? 'bg-green-100 text-green-800'
                                : playlist.status === 'maintenance'
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                            }`}>
                            {playlist.status}
                        </span>
                    </div>

                    {/* Playlist Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 pt-6 border-t border-gray-200">
                        <div>
                            <h3 className="text-sm font-medium text-gray-500 mb-1">Connection Details</h3>
                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <span className="text-sm font-medium text-gray-700 w-24">Domain:</span>
                                    <span className="text-sm text-gray-900">{playlist.domainName}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-sm font-medium text-gray-700 w-24">Port:</span>
                                    <span className="text-sm text-gray-900">{playlist.port}</span>
                                </div>
                                <div className="flex items-center">
                                    <span className="text-sm font-medium text-gray-700 w-24">Username:</span>
                                    <span className="text-sm text-gray-900">{playlist.username}</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-medium text-gray-500 mb-1">Playlist Information</h3>
                            <div className="space-y-2">
                                <div className="flex items-center">
                                    <span className="text-sm font-medium text-gray-700 w-24">Visibility:</span>
                                    <span className={`text-sm px-2 py-0.5 rounded ${playlist.isPublic
                                            ? 'bg-blue-100 text-blue-800'
                                            : 'bg-gray-100 text-gray-800'
                                        }`}>
                                        {playlist.isPublic ? 'Public' : 'Private'}
                                    </span>
                                </div>
                                {playlist.isPublic && playlist.pinCode && (
                                    <div className="flex items-center">
                                        <span className="text-sm font-medium text-gray-700 w-24">PIN:</span>
                                        <span className="text-sm text-gray-900 font-mono">{playlist.pinCode}</span>
                                    </div>
                                )}
                                <div className="flex items-center">
                                    <span className="text-sm font-medium text-gray-700 w-24">Created:</span>
                                    <span className="text-sm text-gray-900">
                                        {new Date(playlist.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex space-x-3 mt-6 pt-6 border-t border-gray-200">
                        <button
                            onClick={() => navigate(`/playlists/${id}/edit`)}
                            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            Edit Playlist
                        </button>
                        <button
                            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500"
                        >
                            Connect to Stream
                        </button>
                    </div>
                </div>

                {/* Videos/Content Section (Placeholder) */}
                <div className="bg-white rounded-lg shadow-md p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Playlist Content</h2>
                    <div className="text-center py-12 text-gray-500">
                        <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        <p className="mt-2">No videos available yet</p>
                        <p className="text-sm">Videos from this playlist will appear here</p>
                    </div>
                </div>
            </div>

            {/* PIN Modal */}
            {showPinModal && (
                <div className="fixed inset-0 z-50 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4">
                        <div className="fixed inset-0 bg-gray-500 bg-opacity-75" onClick={() => setShowPinModal(false)} />
                        <div className="relative bg-white rounded-lg p-6 max-w-sm w-full">
                            <h3 className="text-lg font-semibold mb-4">Enter PIN Code</h3>
                            <form onSubmit={handlePinSubmit}>
                                <input
                                    type="text"
                                    value={pinCode}
                                    onChange={(e) => setPinCode(e.target.value)}
                                    placeholder="Enter PIN"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md mb-4"
                                    autoFocus
                                />
                                <div className="flex space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowPinModal(false)}
                                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PlaylistShow;
