import AddPlaylistModal from "@/components/PlaylistForm/AddPlaylistModal"
import EditPlaylistModal from "@/components/PlaylistForm/EditPlaylistModal"
import PlaylistCard from "@/components/PlaylistForm/PlaylistCard"
import { PlaylistForm } from "@/components/PlaylistForm/Playlistform"
import { apiDeletePlaylist, apiGetAllPlaylist } from "@/services/PlaylistService"
import Cookies from "js-cookie"
import { useEffect, useState } from "react"


const Home = () => {
    const [playlist, setPlaylist] = useState([])
    const [isEditOpen, setIsEditOpen] = useState(false);
    const [selectedPlaylist, setSelectedPlaylist] = useState(null);
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [loading, setLoading] = useState(false)
    // Existing useEffect...

    const handleAddSave = (newPlaylist) => {
        setPlaylist(prev => [...prev, newPlaylist]);  // Optimistic add
        setIsAddOpen(false);
    };
    const handleDelete = async (playlistItem) => {
        // Confirm deletion
        const confirmDelete = window.confirm(
            `Are you sure you want to delete "${playlistItem.name}"? This action cannot be undone.`
        );

        if (!confirmDelete) return;

        try {
            setLoading(true);

            // Call the delete API
            await apiDeletePlaylist(playlistItem.id, Cookies.get('token'));

            // Optimistic UI update: Remove from local state
            setPlaylist(prev => prev.filter(p => p.id !== playlistItem.id));

            // Optional: Show success message
            alert('Playlist deleted successfully');
        } catch (error) {
            console.error('Delete failed:', error);
            alert(error.message || 'Failed to delete playlist. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (playlistItem) => {
        setSelectedPlaylist(playlistItem);
        setIsEditOpen(true);
    };

    const handleSave = (updatedPlaylist) => {
        // Optimistic update or refetch
        setPlaylist(prev => prev.map(p => p.id === updatedPlaylist.id ? updatedPlaylist : p));
        setIsEditOpen(false);
        setSelectedPlaylist(null);
    };
    useEffect(() => {
        async function fetch() {
            const response = await apiGetAllPlaylist(Cookies.get('token'))
            console.log(`hello ${JSON.stringify(response)}`)
            setPlaylist(response.playlists)
        }
        fetch()
    }, [])
    return <div className="min-h-screen py-12">
        <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900">Your Playlists</h1>
            <button
                onClick={() => setIsAddOpen(true)}
                className="px-4 py-2 bg-green-600 text-white font-medium rounded-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
            >
                + Add Playlist
            </button>
        </div>
        <div className="grid grid-cols-4 gap-4">
            {playlist.map((element, index) => (
                <PlaylistCard
                    key={element.id}
                    playlist={element}
                    onShow={(playlist) => console.log('Show:', playlist)}  // Replace with modal or route
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            ))}
        </div>
        <EditPlaylistModal
            isOpen={isEditOpen}
            onClose={() => { setIsEditOpen(false); setSelectedPlaylist(null); }}
            playlist={selectedPlaylist}
            onSave={handleSave}

        />



        <AddPlaylistModal
            isOpen={isAddOpen}
            onClose={() => setIsAddOpen(false)}
            onSave={handleAddSave}
        />
    </div>
}

export default Home
