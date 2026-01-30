import React, { useState } from 'react';

const UserProfile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    firstName: 'Jean',
    lastName: 'Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78',
    bio: 'Développeur passionné avec 5 ans d\'expérience dans le développement web.',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&h=100&q=80',
    jobTitle: 'Développeur Frontend',
    company: 'Tech Solutions Inc.',
    location: 'Paris, France'
  });

  const [editedProfile, setEditedProfile] = useState(profile);

  const handleEdit = () => {
    setIsEditing(true);
    setEditedProfile(profile);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditedProfile(profile);
  };

  const handleSave = () => {
    setProfile(editedProfile);
    setIsEditing(false);
  };

  const handleChange = (field, value) => {
    setEditedProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Profil utilisateur</h1>
          <p className="text-lg text-gray-600">Gérez vos informations personnelles</p>
        </div>

        <div className="profile-card">
          {/* Header with avatar and name */}
          <div className="flex flex-col md:flex-row items-center mb-8">
            <div className="relative mb-4 md:mb-0 md:mr-6">
              <img 
                src={profile.avatar} 
                alt="Avatar" 
                className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
              />
              {isEditing && (
                <button 
                  onClick={() => handleChange('avatar', prompt('Entrez l\'URL de votre avatar:', profile.avatar) || profile.avatar)}
                  className="absolute bottom-0 right-0 bg-blue-600 text-white rounded-full p-2 hover:bg-blue-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                  </svg>
                </button>
              )}
            </div>
            
            <div className="text-center md:text-left">
              {isEditing ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={editedProfile.firstName}
                    onChange={(e) => handleChange('firstName', e.target.value)}
                    className="input-field text-2xl font-bold"
                    placeholder="Prénom"
                  />
                  <input
                    type="text"
                    value={editedProfile.lastName}
                    onChange={(e) => handleChange('lastName', e.target.value)}
                    className="input-field text-2xl font-bold"
                    placeholder="Nom"
                  />
                </div>
              ) : (
                <h2 className="text-3xl font-bold text-gray-900">
                  {profile.firstName} {profile.lastName}
                </h2>
              )}
              
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.jobTitle}
                  onChange={(e) => handleChange('jobTitle', e.target.value)}
                  className="input-field mt-1 text-lg text-gray-600"
                  placeholder="Poste"
                />
              ) : (
                <p className="text-xl text-gray-600">{profile.jobTitle}</p>
              )}
              
              {isEditing ? (
                <input
                  type="text"
                  value={editedProfile.company}
                  onChange={(e) => handleChange('company', e.target.value)}
                  className="input-field mt-1 text-gray-500"
                  placeholder="Entreprise"
                />
              ) : (
                <p className="text-gray-500">{profile.company}</p>
              )}
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex justify-end space-x-3 mb-8">
            {isEditing ? (
              <>
                <button onClick={handleCancel} className="btn-secondary">
                  Annuler
                </button>
                <button onClick={handleSave} className="btn-primary">
                  Sauvegarder
                </button>
              </>
            ) : (
              <button onClick={handleEdit} className="btn-primary flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                </svg>
                Modifier le profil
              </button>
            )}
          </div>

          {/* Profile details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                {isEditing ? (
                  <input
                    type="email"
                    value={editedProfile.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    className="input-field"
                  />
                ) : (
                  <p className="text-gray-900">{profile.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={editedProfile.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    className="input-field"
                  />
                ) : (
                  <p className="text-gray-900">{profile.phone}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Localisation</label>
                {isEditing ? (
                  <input
                    type="text"
                    value={editedProfile.location}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className="input-field"
                  />
                ) : (
                  <p className="text-gray-900">{profile.location}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Biographie</label>
              {isEditing ? (
                <textarea
                  value={editedProfile.bio}
                  onChange={(e) => handleChange('bio', e.target.value)}
                  rows="6"
                  className="input-field"
                  placeholder="Parlez-nous de vous..."
                />
              ) : (
                <p className="text-gray-900 leading-relaxed">{profile.bio}</p>
              )}
            </div>
          </div>

          {/* Stats section */}
          {!isEditing && (
            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Statistiques</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="bg-blue-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-blue-600">24</div>
                  <div className="text-sm text-gray-600">Projets</div>
                </div>
                <div className="bg-green-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-green-600">5</div>
                  <div className="text-sm text-gray-600">Années d'expérience</div>
                </div>
                <div className="bg-purple-50 rounded-lg p-4 text-center">
                  <div className="text-2xl font-bold text-purple-600">18</div>
                  <div className="text-sm text-gray-600">Compétences</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;