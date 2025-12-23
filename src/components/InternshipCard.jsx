import './InternshipCard.css'

function InternshipCard({ internship, onDelete }) {
  return (
    <div className="internship-card">
      <div className="internship-header">
        <div className="company-info">
          {internship.companyImage && (
            <img 
              src={internship.companyImage} 
              alt={internship.companyName}
              className="company-image"
            />
          )}
          <h3>{internship.companyName}</h3>
        </div>
        <button 
          type="button"
          className="delete-button"
          onClick={() => onDelete(internship.id)}
        >
          ×
        </button>
      </div>
      
      {internship.companyDetails && (
        <p className="internship-details">{internship.companyDetails}</p>
      )}
      
      <div className="internship-info">
        <div className="info-item">
          <span className="info-label">Location:</span>
          <span className="info-value">{internship.location}</span>
        </div>
        
        <div className="info-item">
          <span className="info-label">Duration:</span>
          <span className="info-value">{internship.duration}</span>
        </div>
        
        {internship.stipend && (
          <div className="info-item">
            <span className="info-label">Stipend:</span>
            <span className="info-value">{internship.stipend}</span>
          </div>
        )}
        
        {internship.internsRequired && (
          <div className="info-item">
            <span className="info-label">Interns Required:</span>
            <span className="info-value">{internship.internsRequired}</span>
          </div>
        )}
      </div>
    </div>
  )
}

export default InternshipCard

