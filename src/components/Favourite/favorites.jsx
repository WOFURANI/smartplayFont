// pages/Favorites.jsx
import React, { useState, useEffect } from 'react';

import Cookies from 'js-cookie';

import { apiGetUserFavorites, apiRemoveFromFavorites } from '@/services/favoriteService';

const Favorites = () => {
    const [favorites, setFavorites] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        try {
            setLoading(true);
            const response = await apiGetUserFavorites(Cookies.get('token'));
            setFavorites(response || []);
        } catch (error) {
            console.error('Failed to fetch favorites:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleRemoveFavorite = async (vodID) => {
        try {
            await apiRemoveFromFavorites(vodID, Cookies.get('token'));
            setFavorites(prev => prev.filter(fav => fav.vodID !== vodID));
        } catch (error) {
            console.error('Failed to remove favorite:', error);
            alert('Failed to remove from favorites');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading favorites...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-4">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">My Favorites</h1>
                        <p className="mt-2 text-gray-600">
                            {favorites.length} {favorites.length === 1 ? 'item' : 'items'} in your favorites
                        </p>
                    </div>
                    <button
                        onClick={fetchFavorites}
                        className="px-4 py-2 bg-white border border-gray-300 rounded-md hover:bg-gray-50 flex items-center"
                    >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Refresh
                    </button>
                </div>

                {/* Empty State */}
                {favorites.length === 0 ? (
                    <div className="bg-white rounded-lg shadow-md p-12 text-center">
                        <svg className="mx-auto h-16 w-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <h3 className="mt-4 text-xl font-medium text-gray-900">No favorites yet</h3>
                        <p className="mt-2 text-gray-500">
                            Start adding videos to your favorites to see them here!
                        </p>
                        <button
                            onClick={() => window.location.href = '/browse'}
                            className="mt-6 px-6 py-3 bg-red-600 text-white rounded-md hover:bg-red-700"
                        >
                            Browse Videos
                        </button>
                    </div>
                ) : (
                    /* Favorites Grid */
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {favorites.map((favorite) => (
                            <div
                                key={favorite.id}
                                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
                            >
                                {/* Video Thumbnail Placeholder */}
                                <div className="relative bg-gray-200 aspect-video flex items-center justify-center">
                                    <svg className="w-16 h-16 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" />
                                    </svg>
                                    {/* Favorite Button Overlay */}
                                    <button
                                        onClick={() => handleRemoveFavorite(favorite.vodID)}
                                        className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-50"
                                    >
                                        <svg className="w-5 h-5 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>

                                {/* Video Info */}
                                <div className="p-4">
                                    <h3 className="font-semibold text-gray-900 mb-1">
                                        VOD #{favorite.vodID}
                                    </h3>
                                    <p className="text-sm text-gray-600">
                                        Added {new Date(favorite.createdAt).toLocaleDateString()}
                                    </p>
                                    <button
                                        className="mt-3 w-full px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700"
                                    >
                                        Watch Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
