import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

const BeatCreate = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [salesmen, setSalesmen] = useState([]);
    const [selectedSalesmenIds, setSelectedSalesmenIds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tempSelectedIds, setTempSelectedIds] = useState([]);

    useEffect(() => {
        const fetchCreateDetails = async () => {
            try {
                const token = localStorage.getItem('accessToken');
                const response = await api.get('http://localhost:5156/api/beats/create', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setSalesmen(response.data);
                setLoading(false);
            } catch (err) {
                console.error("Error fetching beat create details:", err);
                setError("Failed to load salesmen. Please try again.");
                setLoading(false);
            }
        };

        fetchCreateDetails();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        if (!name.trim()) {
            setError("Beat Name is required.");
            return;
        }

        const beatDTO = {
            Name: name,
            AssignedSalesmanIds: selectedSalesmenIds
        };

        try {
            const token = localStorage.getItem('accessToken');
            await api.post('http://localhost:5156/api/beats/create', beatDTO, {
                headers: { Authorization: `Bearer ${token}` }
            });
            navigate('/master/beat-view');
        } catch (err) {
            console.error("Error creating beat:", err);
            setError("Failed to create beat. Please try again.");
        }
    };

    const handleOpenModal = () => {
        setTempSelectedIds([...selectedSalesmenIds]);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    const handleConfirmSelection = () => {
        setSelectedSalesmenIds(tempSelectedIds);
        setIsModalOpen(false);
    };

    const toggleSelection = (id) => {
        setTempSelectedIds(prev => {
            if (prev.includes(id)) {
                return prev.filter(item => item !== id);
            } else {
                return [...prev, id];
            }
        });
    };

    const removeSalesman = (id) => {
        setSelectedSalesmenIds(prev => prev.filter(item => item !== id));
    };

    const getSelectedSalesmenObjects = () => {
        return salesmen.filter(s => selectedSalesmenIds.includes(s.id));
    };

    if (loading) return <div className="container mt-4"><div className="spinner-border text-primary" role="status"><span className="visually-hidden">Loading...</span></div></div>;

    return (
        <div className="container mt-4">
            <div className="row justify-content-center">
                <div className="col-lg-10">
                    <div className="card shadow-sm">
                        <div className="card-header bg-white">
                            <h2 className="card-title h4 mb-0">Create New Beat</h2>
                        </div>
                        <div className="card-body">
                            {error && <div className="alert alert-danger">{error}</div>}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label htmlFor="beatName" className="form-label">Beat Name</label>
                                    <input
                                        type="text"
                                        id="beatName"
                                        className="form-control"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Enter Beat Name"
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Assign Salesmen</label>

                                    <div className="position-relative">
                                        <div
                                            className="form-control d-flex flex-wrap gap-2 align-items-center"
                                            style={{ minHeight: '38px', backgroundColor: '#fff', cursor: 'pointer', paddingRight: '40px' }}
                                            onClick={handleOpenModal}
                                        >
                                            {selectedSalesmenIds.length === 0 && <span className="text-muted small">Select Salesmen...</span>}
                                            {getSelectedSalesmenObjects().map(salesman => (
                                                <div key={salesman.id} className="badge bg-light text-primary border d-flex align-items-center p-1 px-2 rounded-pill">
                                                    <span className="me-2">{salesman.name}</span>
                                                    <button
                                                        type="button"
                                                        className="btn-close"
                                                        style={{ fontSize: '0.65rem' }}
                                                        onClick={(e) => { e.stopPropagation(); removeSalesman(salesman.id); }}
                                                        aria-label="Remove"
                                                    ></button>
                                                </div>
                                            ))}
                                        </div>
                                        <button
                                            type="button"
                                            className="btn btn-link position-absolute top-50 end-0 translate-middle-y text-muted p-0 me-2"
                                            onClick={handleOpenModal}
                                            title="Select Salesmen"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-box-arrow-up-right" viewBox="0 0 16 16">
                                                <path fillRule="evenodd" d="M8.636 3.5a.5.5 0 0 0-.5-.5H1.5A1.5 1.5 0 0 0 0 4.5v10A1.5 1.5 0 0 0 1.5 16h10a1.5 1.5 0 0 0 1.5-1.5V7.864a.5.5 0 0 0-1 0V14.5a.5.5 0 0 1-.5.5h-10a.5.5 0 0 1-.5-.5v-10a.5.5 0 0 1 .5-.5h6.636a.5.5 0 0 0 .5-.5z" />
                                                <path fillRule="evenodd" d="M16 .5a.5.5 0 0 0-.5-.5h-5a.5.5 0 0 0 0 1h3.793L6.146 9.146a.5.5 0 1 0 .708.708L15 1.707V5.5a.5.5 0 0 0 1 0v-5z" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="form-text">
                                        {selectedSalesmenIds.length} salesmen selected
                                    </div>
                                </div>

                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn btn-primary">Create Beat</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <>
                    <div className="modal fade show d-block" tabIndex="-1" role="dialog">
                        <div className="modal-dialog modal-lg modal-dialog-centered" role="document">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Select Salesmen</h5>
                                    <button type="button" className="btn-close" onClick={handleCloseModal} aria-label="Close"></button>
                                </div>
                                <div className="modal-body">
                                    {salesmen.length > 0 ? (
                                        <div className="table-responsive">
                                            <table className="table table-hover table-striped">
                                                <thead className="table-light">
                                                    <tr>
                                                        <th style={{ width: '50px' }}>Select</th>
                                                        <th>ID</th>
                                                        <th>Name</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {salesmen.map(salesman => (
                                                        <tr key={salesman.id} onClick={() => toggleSelection(salesman.id)} style={{ cursor: 'pointer' }}>
                                                            <td>
                                                                <input
                                                                    className="form-check-input"
                                                                    type="checkbox"
                                                                    checked={tempSelectedIds.includes(salesman.id)}
                                                                    onChange={() => { }}
                                                                    style={{ cursor: 'pointer' }}
                                                                />
                                                            </td>
                                                            <td>{salesman.id}</td>
                                                            <td>{salesman.name}</td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    ) : (
                                        <div className="text-center p-4 border rounded bg-light text-muted">
                                            No salesmen found. <a href="/master/salesman-create" className="text-decoration-none">Create a new salesman</a>
                                        </div>
                                    )}
                                </div>
                                <div className="modal-footer">
                                    <button type="button" className="btn btn-secondary" onClick={handleCloseModal}>
                                        Cancel
                                    </button>
                                    <button type="button" className="btn btn-primary" onClick={handleConfirmSelection}>
                                        Confirm
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="modal-backdrop fade show"></div>
                </>
            )}
        </div>
    );
};

export default BeatCreate;
