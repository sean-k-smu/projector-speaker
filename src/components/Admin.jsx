//Authors: Sam Oystreck (A00478278)
//         OpenAI ChatGPT
//Purpose: Contains an admin page for the Woodland Conservation Site

import React, { useState, useEffect } from 'react';
import axios from "axios";
import { serverHost } from "../constants"
import { useNavigate } from 'react-router-dom';



const Admin = () => {

    //Variables
    //Two empty arrays which will be filled with approved images
    const [approvedArray, setApprovedArray] = useState([]);
    const [pendingArray, setPendingArray] = useState([]);
    //For modal display
    const [selectedItem, setSelectedItem] = useState(null);
    const closeModal = () => setSelectedItem(null);
    const [description, setDescription] = useState('no description');
    const navigate = useNavigate();

    // Admin authentication
const [isAuthenticated, setIsAuthenticated] = useState(null);
const [password, setPassword] = useState("");
const [loginError, setLoginError] = useState("");



    // ----------------- POPULATING IMAGE ARRAYS -----------------
/**
* Fetch approved and pending images from server and populate state arrays.
* 
* @returns {Promise<void>}
*/
    /** useEffect(() => {
        async function getImages() {
            //Get the response.data from our axios request
            const approved = await axios.get(serverHost + "/api/acceptedImages")
            setApprovedArray(approved.data);
            const pending = await axios.get(serverHost + "/api/pendingImages")
            setPendingArray(pending.data);
        }

        getImages();

    }, []); */

    // Check whether an admin session already exists
useEffect(() => {
    async function checkAdminStatus() {
        try {
            const response = await axios.get(
                serverHost + "/api/admin/status",
                { withCredentials: true }
            );

            setIsAuthenticated(response.data.isAdmin);
        } catch (err) {
            setIsAuthenticated(false);
        }
    }

    checkAdminStatus();
}, []);

    // Added by Ornella Ingrid Uwayo (A00466302) to require admin authentication before fetching images
    useEffect(() => {
    if (isAuthenticated !== true) return;

    async function getImages() {
        try {
            // Get approved images
            const approved = await axios.get(
                serverHost + "/api/acceptedImages"
            );
            setApprovedArray(approved.data);

            // Get pending images
            const pending = await axios.get(
                serverHost + "/api/pendingImages",
                { withCredentials: true }
            );
            setPendingArray(pending.data);

        } catch (error) {
            console.error("Failed to load images:", error);
        }
    }

    getImages();
}, [isAuthenticated]);

    const fetchPendingDescription = async (filename) => {
    try {
        const response = await axios.get(
            `${serverHost}/api/pendingDescription/${filename}`
        );

        setDescription(response.data.description);

    } catch (err) {
        console.error(err);
        setDescription("No description available.");
    }
};

// ADMIN LOGIN added by Ornella Ingrid Uwayo (A00466302) to require admin authentication before accessing the admin page
const handleLogin = async (e) => {
    e.preventDefault();
    setLoginError("");

    try {
        const response = await axios.post(
            serverHost + "/api/admin/login",
            { password },
            { withCredentials: true }
        );

        if (response.data.success) {
            setIsAuthenticated(true);
            setPassword("");
        }
    } catch (error) {
        setLoginError(
            error.response?.data?.message || "Login failed. Please try again."
        );
    }
};

// ADMIN LOGOUT by Ornella Ingrid Uwayo (A00466302) to allow admin to log out and clear session
const handleLogout = async () => {
    try {
        await axios.post(
            serverHost + "/api/admin/logout",
            {},
            { withCredentials: true }
        );

        setIsAuthenticated(false);
        setApprovedArray([]);
        setPendingArray([]);
        setSelectedItem(null);
    } catch (error) {
        console.error("Logout failed:", error);
    }
};

const fetchDescription = async (filename) => {
    try {
        const response = await axios.get(
            `${serverHost}/api/description/${filename}`
        );

        setDescription(response.data.description);

    } catch (err) {
        console.error(err);
        setDescription("No description available.");
    }
};

    // ----------------- POPULATING IMAGE ARRAYS -----------------

    // ----------------- ACCEPT PENDING -----------------
    /**
 * Accept a pending image and move it to the approved array.
 * 
 * @param {string} filename - Name of the image to accept
 * @returns {Promise<void>}
 */
    const handleAccept = async (filename) => {
        try {
            //Ask server to accept
            await axios.post(`${serverHost}/api/accept`, { filename }, { withCredentials: true });

            // Update local arrays
            setPendingArray((prev) => prev.filter((f) => f !== filename));
            setApprovedArray((prev) => [...prev, filename]);

            // Close modal
            setSelectedItem(null);
        } catch (err) {
            console.error("Accept failed:", err);
        }
    };
    // ----------------- ACCEPT PENDING -----------------

    // ----------------- DENY PENDING -----------------
    /**
 * Deny a pending image and remove it from the pending array.
 * 
 * @param {string} filename - Name of the image to deny
 * @returns {Promise<void>}
 */
    const handleDeny = async (filename) => {
        try {
            //Ask server to deny
            await axios.post(`${serverHost}/api/deny`, { filename }, { withCredentials: true });

            // Update local arrays
            setPendingArray((prev) => prev.filter((f) => f !== filename));

            // Close modal
            setSelectedItem(null);
        } catch (err) {
            console.error("Deny failed:", err);
        }
    };
    // ----------------- DENY PENDING -----------------

    // ----------------- REMOVE ACCEPTED -----------------
    /**
     * Remove an accepted image from the approved array.
     * 
     * @param {string} filename - Name of the image to remove
     * @returns {Promise<void>}
     */
    const handleRemove = async (filename) => {
        try {
            // POST to server to delete image from accepted
            await axios.post(`${serverHost}/api/remove`, { filename }, { withCredentials: true });

            // Update local state arrays
            setApprovedArray((prev) => prev.filter((f) => f !== filename));

            // Close modal
            setSelectedItem(null);
        } catch (err) {
            console.error("Remove failed:", err);
        }
    };
    // ----------------- REMOVE ACCEPTED -----------------

    // ----------------- DISPLAY PAGE -----------------


// Show a loading message while checking the admin session
if (isAuthenticated === null) {
    return <p className="p-8 text-center">Checking admin access...</p>;
}

// Show the password screen if the user is not logged in
if (isAuthenticated === false) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
            <form
                onSubmit={handleLogin}
                className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md"
            >
                <h1 className="text-2xl font-bold text-center mb-6 text-gray-900 dark:text-yellow-100">
                    Admin Login
                </h1>

                <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter admin password"
                    className="w-full p-3 border rounded mb-4 text-gray-900"
                    required
                />

                {loginError && (
                    <p className="text-red-500 mb-4">{loginError}</p>
                )}

                <button
                    type="submit"
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white font-bold py-3 rounded"
                >
                    Log In
                </button>
            </form>
        </div>
    );
}
    return (

        <div className="p-8 bg-gray-100 dark:bg-gray-900 min-h-screen">
            <header className="text-center text-black py-20 px-4">
                <h1 className="text-7xl font-calibri text-center mb-6 text-gray-900 dark:text-yellow-100">
                    Woodland Conservation Area Admin Page
                </h1>
                <button
  onClick={handleLogout}
  className="bg-red-600 hover:bg-red-700 text-white font-bold px-5 py-2 rounded-lg"
>
  Logout
</button>
            </header>

            {/* Pending Grid */}
            <h2 className="text-4xl font-calibri text-gray-900 dark:text-yellow-100 mb-2">
                Pending
            </h2>
            <div
                id="pendingGallery"
                className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-yellow-500/50 min-h-64 pb-16"
            >
                {pendingArray.map((filename, i) => (
                    <div
                        key={i}
                        className="relative group overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105"
                    >
                        {/* Image */}
                        <img
                            data-cy="pending-image"
                            src={`${serverHost}/api/pending/${filename}`}
                            alt={filename}
                            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                            onClick={async () => 
                            {
                                setSelectedItem(filename);
                                await fetchPendingDescription(`${filename}`);
                            }
                            }
                        />
                    </div>

                ))}
            </div>

            <div
                id="divider"
                className="p-8">
            </div>

            {/* Accepted Grid */}
            <h2 className="text-4xl font-calibri text-gray-900 dark:text-yellow-100 mb-2">
                Accepted
            </h2>
            <div
                id="AcceptedGallery"
                className="p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 bg-blue-500/50 min-h-64"
            >
                {approvedArray.map((filename, i) => (
                    <div
                        key={i}
                        className="relative group overflow-hidden rounded-lg shadow-lg transform transition-all duration-300 hover:scale-105"
                    >
                        {/* Image */}
                        <img
                            data-cy="accepted-image"
                            src={`${serverHost}/api/accepted/${filename}`}
                            alt={filename}
                            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                            onClick={async () => {
                                
                                setSelectedItem(filename);
                                await fetchDescription(`${filename}`);
                            
                            }}
                        />
                    </div>
                ))}
            </div>


            {/*Modal*/}
            {selectedItem && (
                <div data-cy="admin-modal" className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 relative max-w-lg w-full">

                        {/* Close button */}
                        <button
                            className="absolute top-2 right-2 bg-yellow-500 text-white rounded-full p-2"
                            onClick={closeModal}
                        >
                            ✕
                        </button>

                        {/* Image */}
                        <img
                            src={`${serverHost}/api/${approvedArray.includes(selectedItem) ? "accepted" : "pending"
                                }/${selectedItem}`}
                            alt={selectedItem}
                            className="w-auto h-auto object-fill rounded-lg mb-4"
                        />

                        <p  data-cy="admin-description" className="text-center text-gray-700 dark:text-yellow-100 font-calibri">
                            {description && description.length > 0 ? description : "No Description Available."}
                        </p>

                        {/* Buttons */}
                        <div className="flex justify-center gap-4">
                            {pendingArray.includes(selectedItem) && (
                                <>
                                    <button
                                    data-cy="accept-btn"
                                        className="bg-blue-500 text-white px-4 py-2 rounded-lg font-calibri"
                                        onClick={() => handleAccept(selectedItem)}
                                    >
                                        Accept
                                    </button>
                                    <button
                                    data-cy="deny-btn"
                                        className="bg-yellow-500 text-white px-4 py-2 rounded-lg font-calibri"
                                        onClick={() => handleDeny(selectedItem)}
                                    >
                                        Deny
                                    </button>
                                </>
                            )}

                            {approvedArray.includes(selectedItem) && (
                                <button
                                data-cy="remove-btn"
                                    className="bg-yellow-600 text-white px-4 py-2 rounded-lg font-calibri"
                                    onClick={() => {
                                        if (window.confirm("Are you sure you want to remove this image?")) {
                                            handleRemove(selectedItem);
                                        }
                                    }}
                                >
                                    Remove
                                </button>
                            )}

                             {approvedArray.includes(selectedItem) && (
                                <button
                                data-cy="edit-btn"
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg font-calibri"
                                    onClick={() => {
                                        navigate('/edit', {state: {filename: selectedItem,description}});

                                    }}
                                >
                                    Edit
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};
export default Admin