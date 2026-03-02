const PlaceholderPage = ({ title }) => {
    return (
        <div className="fiori-container">
            <div className="fiori-card">
                <div className="fiori-card-header">
                    <h2 className="fiori-card-title">{title}</h2>
                </div>
                <div className="fiori-card-content">
                    <p>This page is under construction.</p>
                </div>
            </div>
        </div>
    );
};

export default PlaceholderPage;
