import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { MENUS } from '../../config/menuConfig';
import { APP_CONFIG } from '../../config';

const Navbar = ({ isOpen, onClose }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
        onClose(); // Close sidebar on logout
    };

    if (!user) return null;

    // Normalize RoleId to number just in case
    const roleId = Number(user.roleId);
    const isAdmin = roleId === 0;

    const filterItems = (items) => {
        return items.filter(item => {
            const itemRole = item.role || 'all';
            if (itemRole === 'all') return true;
            if (itemRole === 'admin' && isAdmin) return true;
            return false;
        });
    };

    const filteredMenus = MENUS.filter(menu => {
        if (menu.role === 'all') return true;
        if (menu.role === 'admin' && isAdmin) return true;
        return false;
    }).map(menu => ({
        ...menu,
        items: filterItems(menu.items)
    })).filter(menu => menu.items.length > 0);

    return (
        <>
            {/* Desktop Navbar (Visible on Large Screens) */}
            <div className="collapse navbar-collapse d-none d-lg-block">
                <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-3">
                    {filteredMenus.map((menu, index) => (
                        <li className="nav-item dropdown" key={index}>
                            <a
                                className="nav-link dropdown-toggle fw-semibold text-dark"
                                href="#"
                                id={`navbarDropdown${index}`}
                                role="button"
                                data-bs-toggle="dropdown"
                                aria-expanded="false"
                            >
                                {menu.title}
                            </a>
                            <ul className="dropdown-menu shadow-sm" aria-labelledby={`navbarDropdown${index}`}>
                                {menu.items.map((item, idx) => (
                                    <li key={idx}>
                                        <Link
                                            className="dropdown-item"
                                            to={item.path}
                                        >
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>
                <div className="d-flex align-items-center gap-3">
                    <span className="navbar-text text-dark fw-bold">
                        {user.name}
                    </span>
                    <button
                        className="btn btn-outline-dark btn-sm"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>
            </div>

            {/* Mobile Offcanvas Sidebar (Visible on Small Screens) */}
            <div className={`offcanvas offcanvas-start ${isOpen ? 'show' : ''} d-lg-none`} tabIndex="-1" style={{ visibility: isOpen ? 'visible' : 'hidden' }}>
                <div className="offcanvas-header bg-light border-bottom">
                    <h5 className="offcanvas-title">Menu</h5>
                    <button type="button" className="btn-close text-reset" onClick={onClose} aria-label="Close"></button>
                </div>
                <div className="offcanvas-body p-0">
                    <div className="accordion accordion-flush" id="menuAccordion">
                        {filteredMenus.map((menu, index) => (
                            <div className="accordion-item" key={index}>
                                <h2 className="accordion-header" id={`heading${index}`}>
                                    <button
                                        className="accordion-button collapsed"
                                        type="button"
                                        data-bs-toggle="collapse"
                                        data-bs-target={`#collapse${index}`}
                                        aria-expanded="false"
                                        aria-controls={`collapse${index}`}
                                    >
                                        {menu.title}
                                    </button>
                                </h2>
                                <div
                                    id={`collapse${index}`}
                                    className="accordion-collapse collapse"
                                    aria-labelledby={`heading${index}`}
                                    data-bs-parent="#menuAccordion"
                                >
                                    <div className="accordion-body p-0">
                                        <div className="list-group list-group-flush">
                                            {menu.items.map((item, idx) => (
                                                <Link
                                                    key={idx}
                                                    to={item.path}
                                                    className="list-group-item list-group-item-action border-0 ps-4 py-2"
                                                    onClick={onClose}
                                                >
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="offcanvas-footer border-top p-3 bg-light">
                    <button className="btn btn-outline-danger w-100" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>
            {/* Backdrop */}
            {isOpen && <div className="offcanvas-backdrop fade show d-lg-none" onClick={onClose}></div>}
        </>
    );
};

export default Navbar;
