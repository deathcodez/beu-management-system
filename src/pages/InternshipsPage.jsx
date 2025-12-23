import { useState } from 'react'
import './InternshipsPage.css'
import InternshipCard from '../components/InternshipCard.jsx'

function InternshipsPage() {
  const [internships, setInternships] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    companyName: '',
    companyDetails: '',
    duration: '',
    stipend: '',
    location: '',
    internsRequired: '',
    companyImage: null
  })

  const handleInputChange = (e) => {
    const { name, value, files } = e.target
    if (name === 'companyImage' && files && files[0]) {
      const reader = new FileReader()
      reader.onloadend = () => {
        setFormData({
          ...formData,
          companyImage: reader.result
        })
      }
      reader.readAsDataURL(files[0])
    } else {
      setFormData({
        ...formData,
        [name]: value
      })
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.companyName && formData.duration && formData.location) {
      const newInternship = {
        id: Date.now(),
        ...formData
      }
      setInternships([...internships, newInternship])
      setFormData({
        companyName: '',
        companyDetails: '',
        duration: '',
        stipend: '',
        location: '',
        internsRequired: '',
        companyImage: null
      })
      setShowForm(false)
    }
  }

  const handleDelete = (id) => {
    setInternships(internships.filter(internship => internship.id !== id))
  }

  return (
    <>
      <section className="hero hero--simple">
        <div className="hero-text">
          <h1>Internships</h1>
          <p>Browse and add internship opportunities for BEU students.</p>
        </div>
      </section>

      <div className="internships-container">
        <div className="internships-header">
          <h2>Available Internships</h2>
          <button 
            type="button" 
            className="add-button"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : '+ Add Internship'}
          </button>
        </div>

        {showForm && (
          <form className="internship-form" onSubmit={handleSubmit}>
            <h3>Add New Internship</h3>
            
            <div className="form-group">
              <label htmlFor="companyImage">Company Logo/Image</label>
              <input
                type="file"
                id="companyImage"
                name="companyImage"
                accept="image/*"
                onChange={handleInputChange}
              />
              {formData.companyImage && (
                <div className="image-preview">
                  <img src={formData.companyImage} alt="Preview" className="preview-image" />
                </div>
              )}
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="companyName">Company Name *</label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter company name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">Location *</label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  placeholder="Enter location"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="companyDetails">Company Details</label>
              <textarea
                id="companyDetails"
                name="companyDetails"
                value={formData.companyDetails}
                onChange={handleInputChange}
                rows="3"
                placeholder="Enter company details and description"
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="duration">Duration *</label>
                <input
                  type="text"
                  id="duration"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                  placeholder="e.g., 3 months, 6 months"
                />
              </div>

              <div className="form-group">
                <label htmlFor="stipend">Stipend</label>
                <input
                  type="text"
                  id="stipend"
                  name="stipend"
                  value={formData.stipend}
                  onChange={handleInputChange}
                  placeholder="e.g., ₹5000/month, Unpaid"
                />
              </div>

              <div className="form-group">
                <label htmlFor="internsRequired">Number of Interns Required</label>
                <input
                  type="number"
                  id="internsRequired"
                  name="internsRequired"
                  value={formData.internsRequired}
                  onChange={handleInputChange}
                  min="1"
                  placeholder="Enter number"
                />
              </div>
            </div>

            <div className="form-actions">
              <button type="submit" className="submit-button">
                Add Internship
              </button>
              <button 
                type="button" 
                className="cancel-button"
                onClick={() => setShowForm(false)}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {internships.length === 0 && !showForm ? (
          <div className="no-internships">
            <p>No internships added yet. Click "Add Internship" to add one.</p>
          </div>
        ) : (
          <div className="internships-list">
            {internships.map(internship => (
              <InternshipCard
                key={internship.id}
                internship={internship}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default InternshipsPage


