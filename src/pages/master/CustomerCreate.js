import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const CustomerCreate = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [beats, setBeats] = useState([]);
    const [selectedBeat, setSelectedBeat] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

    useEffect(() => {
        const fetchCreateDetails = async () => {
            try {
                const token = localStorage.getItem('accessToken');
                // Fetching beats for selection
                const response = await api.get('http://localhost:5156/api/shops/create', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setBeats(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching customer create details:", err);
                // If the error is a 404 Not Found, it likely means no beats exist yet.
                // We should handle this gracefully so the empty state UI can be shown.
                if (err.response && err.response.status === 404) {
                    setBeats([]);
                } else {
                    setError("Failed to load beats. Please try again.");
                }
                setLoading(false);
            }
        };

        fetchCreateDetails();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!name.trim()) {
            setError("Customer Name is required.");
            return;
        }
        if (!selectedBeat) {
            setError("Please select a Beat.");
            return;
        }

        const shopDTO = {
            Name: name,
            PhoneNumber: phoneNumber,
            BeatId: selectedBeat.id // Assuming the beat object has an 'id' property
        };

        try {
            const token = localStorage.getItem('accessToken');
            await api.post('http://localhost:5156/api/shops/create', shopDTO, {
                headers: { Authorization: `Bearer ${token}` }
            });

            // Show custom confirmation modal instead of window.confirm
            setIsConfirmModalOpen(true);
        } catch (err) {
            console.error("Error creating customer:", err);
            setError("Failed to create customer. Please try again.");
        }
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleSelectBeat = (beat) => {
        setSelectedBeat(beat);
        setIsModalOpen(false); // Automatically close modal on selection
    };

    const handleConfirmYes = () => {
        // Reset form for new entry
        setName('');
        setPhoneNumber('');
        setSelectedBeat(null);
        setIsConfirmModalOpen(false);
    };

    const handleConfirmNo = () => {
        setIsConfirmModalOpen(false);
        navigate('/master/customer-view');
    };

    if (loading) return <div className="container mt-4"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

    return (
        <div className="container mt-4 mb-5">
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <div className="card shadow-sm border-0">
                        <div className="card-header bg-white border-bottom-0 pt-4 pb-0">
                            <h2 className="card-title h4 mb-0 text-center">Create New Customer</h2>
                        </div>
                        <div className="card-body p-4">
                            {error && <div className="alert alert-danger">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="shopName" className="form-label fw-bold">Customer Name</label>
                                    <input
                                        type="text"
                                        id="shopName"
                                        className="form-control form-control-lg"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter Customer Name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="phoneNumber" className="form-label fw-bold">Phone Number (Optional)</label>
                                    <input
                                        type="tel"
                                        id="phoneNumber"
                                        className="form-control form-control-lg"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value)}
                                        placeholder="Enter Phone Number"
                                    />
                                </div>

                                <div className="mb-4">
                                    <label className="form-label fw-bold">Assign Beat</label>
                                    <div className="position-relative">
                                        <div
                                            className="form-control form-control-lg d-flex align-items-center justify-content-between"
                                            style={{ minHeight: '48px', backgroundColor: '#fff', cursor: 'pointer' }}
                                            onClick={handleOpenModal}
                                        >
                                            <span className={`text-truncate ${!selectedBeat ? "text-muted" : "text-dark"}`}>
                                                {selectedBeat ? selectedBeat.name : "Select a Beat..."}
                                            </span>
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-chevron-down text-muted ms-2" viewBox="0 0 16 16">
                                                <path fillRule="evenodd" d="M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div className="d-grid gap-2">
                                    <button type="submit" className="btn btn-primary btn-lg">Create Customer</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {/* Beat Selection Modal */}
            {isModalOpen && (
                <>
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-fullscreen-sm-down" role="document">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Select Beat</h5>
                                    <button type="button" className="btn-close" onClick={handleCloseModal} aria-label="Close"></button>
                                </div>
                                <div className="modal-body p-0">
                                    {beats.length > 0 ? (
                                        <div className="list-group list-group-flush">
                                            {beats.map(beat => (
                                                <button
                                                    key={beat.id}
                                                    type="button"
                                                    className={`list-group-item list-group-item-action d-flex justify-content-between align-items-center p-3 ${selectedBeat && selectedBeat.id === beat.id ? "active" : ""}`}
                                                    onClick={() => handleSelectBeat(beat)}
                                                >
                                                    <span className="fw-medium">{beat.name}</span>
                                                    {selectedBeat && selectedBeat.id === beat.id && (
                                                        <span className="badge bg-primary rounded-pill">Selected</span>
                                                    )}
                                                </button>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center p-4 border rounded bg-light text-muted m-3">
                                            No beats found. <a href="/master/beat-create" className="text-decoration-none">Create a new beat</a>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}

            {/* Success Confirmation Modal */}
            {isConfirmModalOpen && (
                <>
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                        <div className="modal-dialog modal-dialog-centered p-3" role="document">
                            <div className="modal-content shadow-lg border-0">
                                <div className="modal-header bg-success text-white border-0 justify-content-center pt-4 pb-0">
                                    <div className="display-1 mb-2">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" fill="currentColor" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                                            <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z" />
                                        </svg>
                                    </div>
                                </div>
                                <div className="modal-body text-center p-4">
                                    <h4 className="mb-3 fw-bold text-success">Success!</h4>
                                    <p className="lead mb-4">Customer has been created successfully.</p>
                                    <p className="text-muted mb-0">Do you want to create another?</p>
                                </div>
                                <div className="modal-footer justify-content-center border-0 pb-4">
                                    <button type="button" className="btn btn-primary btn-lg px-5 me-2" onClick={handleConfirmYes}>
                                        Yes
                                    </button>
                                    <button type="button" className="btn btn-outline-secondary btn-lg px-5" onClick={handleConfirmNo}>
                                        No
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
};

export default CustomerCreate;
