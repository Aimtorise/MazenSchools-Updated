import React, { useState } from 'react';
import './EnrollDesign1.css';

const EnrollDesign1 = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [formData, setFormData] = useState({
        // Student Info
        studentName: '',
        dateOfBirth: '',
        grade: '',
        // Parent Info
        parentName: '',
        email: '',
        phone: '',
        // Campus Selection
        city: '',
        campus: '',
        // Additional
        message: ''
    });

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, 4));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));

    const handleSubmit = (e) => {
        e.preventDefault();
        alert('Enrollment submitted! (Demo)');
        console.log(formData);
    };

    const renderStep = () => {
        switch (currentStep) {
            case 1:
                return (
                    <div className="form-step">
                        <h2>Student Information</h2>
                        <div className="form-group">
                            <label>Student Full Name *</label>
                            <input type="text" name="studentName" value={formData.studentName} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label>Date of Birth *</label>
                            <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label>Grade/Class *</label>
                            <select name="grade" value={formData.grade} onChange={handleInputChange} required>
                                <option value="">Select Grade</option>
                                <option value="playgroup">Play Group</option>
                                <option value="nursery">Nursery</option>
                                <option value="kg">KG</option>
                                <option value="1">Class 1</option>
                                <option value="2">Class 2</option>
                                <option value="3">Class 3</option>
                                <option value="4">Class 4</option>
                                <option value="5">Class 5</option>
                            </select>
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div className="form-step">
                        <h2>Parent/Guardian Information</h2>
                        <div className="form-group">
                            <label>Parent/Guardian Name *</label>
                            <input type="text" name="parentName" value={formData.parentName} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label>Email Address *</label>
                            <input type="email" name="email" value={formData.email} onChange={handleInputChange} required />
                        </div>
                        <div className="form-group">
                            <label>Phone Number *</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required />
                        </div>
                    </div>
                );
            case 3:
                return (
                    <div className="form-step">
                        <h2>Campus Selection</h2>
                        <div className="form-group">
                            <label>City *</label>
                            <select name="city" value={formData.city} onChange={handleInputChange} required>
                                <option value="">Select City</option>
                                <option value="islamabad">Islamabad</option>
                                <option value="rawalpindi">Rawalpindi</option>
                                <option value="lahore">Lahore</option>
                                <option value="sargodha">Sargodha</option>
                                <option value="sialkot">Sialkot</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Preferred Campus *</label>
                            <select name="campus" value={formData.campus} onChange={handleInputChange} required>
                                <option value="">Select Campus</option>
                                <option value="e11">E-11 Campus</option>
                                <option value="g13">G-13 Campus</option>
                                <option value="soan">Soan Garden Campus</option>
                                <option value="pwd">PWD Campus</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>Additional Message (Optional)</label>
                            <textarea name="message" value={formData.message} onChange={handleInputChange} rows="4"></textarea>
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div className="form-step review-step">
                        <h2>Review Your Information</h2>
                        <div className="review-section">
                            <h3>Student Details</h3>
                            <p><strong>Name:</strong> {formData.studentName}</p>
                            <p><strong>Date of Birth:</strong> {formData.dateOfBirth}</p>
                            <p><strong>Grade:</strong> {formData.grade}</p>
                        </div>
                        <div className="review-section">
                            <h3>Parent Details</h3>
                            <p><strong>Name:</strong> {formData.parentName}</p>
                            <p><strong>Email:</strong> {formData.email}</p>
                            <p><strong>Phone:</strong> {formData.phone}</p>
                        </div>
                        <div className="review-section">
                            <h3>Campus</h3>
                            <p><strong>City:</strong> {formData.city}</p>
                            <p><strong>Campus:</strong> {formData.campus}</p>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="enroll-design1">
            <div className="enroll-container">
                <div className="enroll-header">
                    <h1>Enroll Your Child</h1>
                    <p>Design 1: Multi-Step Wizard</p>
                </div>

                <div className="progress-bar">
                    <div className={`progress-step ${currentStep >= 1 ? 'active' : ''}`}>
                        <div className="step-number">1</div>
                        <span>Student Info</span>
                    </div>
                    <div className={`progress-step ${currentStep >= 2 ? 'active' : ''}`}>
                        <div className="step-number">2</div>
                        <span>Parent Info</span>
                    </div>
                    <div className={`progress-step ${currentStep >= 3 ? 'active' : ''}`}>
                        <div className="step-number">3</div>
                        <span>Campus</span>
                    </div>
                    <div className={`progress-step ${currentStep >= 4 ? 'active' : ''}`}>
                        <div className="step-number">4</div>
                        <span>Review</span>
                    </div>
                </div>

                <form onSubmit={handleSubmit}>
                    {renderStep()}

                    <div className="form-navigation">
                        {currentStep > 1 && (
                            <button type="button" className="btn btn-outline" onClick={prevStep}>
                                ← Previous
                            </button>
                        )}
                        {currentStep < 4 ? (
                            <button type="button" className="btn btn-primary" onClick={nextStep}>
                                Next →
                            </button>
                        ) : (
                            <button type="submit" className="btn btn-primary">
                                Submit Enrollment
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EnrollDesign1;
