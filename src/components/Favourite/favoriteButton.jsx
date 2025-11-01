
import React, { useState, useEffect } from 'react';
import { apiAddToFavorites, apiRemoveFromFavorites, apiCheckFavoriteStatus } from '@/services/favoriteService';
import Cookies from 'js-cookie';

const FavoriteButton = ({ vodID, size = 'md' }) => {
    const [isFavorite, setIsFavorite] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        checkStatus();
    }, [vodID]);

    const checkStatus = async () => {
        try {
            const response = await apiCheckFavoriteStatus(vodID, Cookies.get('token'));
            setIsFavorite(response.isFavorite);
        } catch (error) {
            console.error('Check favorite error:', error);
        }
    };

    const toggleFavorite = async (e) => {
        e.stopPropagation();
        setLoading(true);

        try {
            if (isFavorite) {
                await apiRemoveFromFavorites(vodID, Cookies.get('token'));
                setIsFavorite(false);
            } else {
                await apiAddToFavorites(vodID, Cookies.get('token'));
                setIsFavorite(true);
            }
        } catch (error) {
            console.error('Toggle favorite error:', error);
            alert(error.response?.data?.message || 'Failed to update favorite');
        } finally {
            setLoading(false);
        }
    };

    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8'
    };

    return (
        <button
            onClick={toggleFavorite}
            disabled={loading}
            className={`p-2 rounded-full transition-all ${isFavorite
                    ? 'text-red-500 hover:text-red-600'
                    : 'text-gray-400 hover:text-gray-600'
                } disabled:opacity-50 hover:bg-white hover:shadow-md`}
            title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
            <svg
                className={sizeClasses[size]}
                fill={isFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                strokeWidth={isFavorite ? 0 : 2}
                viewBox="0 0 24 24"
            >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
            </svg>
        </button>
    );
};

export default FavoriteButton;
