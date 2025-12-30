import React, { useState } from 'react';
import { Sparkles, Download, Plus, Trash2, Wand2 } from 'lucide-react';

export default function AIResumeBuilder() {
  const [resume, setResume] = useState({
    personal: {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: ''
    },
    experience: [],
    education: [],
    skills: []
  });

  const updatePersonal = (field, value) => {
    setResume(prev => ({
      ...prev,
      personal: { ...prev.personal, [field]: value }
    }));
  };

  const addExperience = () => {
    setResume(prev => ({
      ...prev,
      experience: [...prev.experience, {
        id: Date.now(),
        title: '',
        company: '',
        startDate: '',
        endDate: '',
        description: ''
      }]
    }));
  };

  const updateExperience = (id, field, value) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.map(exp =>
        exp.id === id ? { ...exp, [field]: value } : exp
      )
    }));
  };

  const deleteExperience = (id) => {
    setResume(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  const addEducation = () => {
    setResume(prev => ({
      ...prev,
      education: [...prev.education, {
        id: Date.now(),
        degree: '',
        school: '',
        graduationDate: ''
      }]
    }));
  };

  const updateEducation = (id, field, value) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.map(edu =>
        edu.id === id ? { ...edu, [field]: value } : edu
      )
    }));
  };

  const deleteEducation = (id) => {
    setResume(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  const addSkill = (skill) => {
    if (skill && !resume.skills.includes(skill)) {
      setResume(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    }
  };

  const deleteSkill = (skill) => {
    setResume(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }));
  };

  const downloadResume = () => {
    const element = document.getElementById('resume-preview');
    const content = element.innerText;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${resume.personal.name || 'resume'}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-2 flex items-center justify-center gap-2">
            <Sparkles className="text-indigo-600" />
            AI Resume Builder
          </h1>
          <p className="text-gray-600">Build your professional resume</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="bg-white rounded-lg shadow-lg p-6 space-y-6 max-h-[800px] overflow-y-auto">
            {/* Personal Information */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h2>
              <div className="space-y-3">
                <input
                  type="text"
                  placeholder="Full Name"
                  value={resume.personal.name}
                  onChange={(e) => updatePersonal('name', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={resume.personal.email}
                  onChange={(e) => updatePersonal('email', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={resume.personal.phone}
                  onChange={(e) => updatePersonal('phone', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Location"
                  value={resume.personal.location}
                  onChange={(e) => updatePersonal('location', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
                <textarea
                  placeholder="Professional Summary"
                  value={resume.personal.summary}
                  onChange={(e) => updatePersonal('summary', e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Experience */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Experience</h2>
                <button
                  onClick={addExperience}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              {resume.experience.map((exp) => (
                <div key={exp.id} className="mb-4 p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Job Title"
                      value={exp.title}
                      onChange={(e) => updateExperience(exp.id, 'title', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      placeholder="Company"
                      value={exp.company}
                      onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Start Date"
                        value={exp.startDate}
                        onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                      />
                      <input
                        type="text"
                        placeholder="End Date"
                        value={exp.endDate}
                        onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)}
                        className="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                    <textarea
                      placeholder="Description"
                      value={exp.description}
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={() => deleteExperience(exp.id)}
                      className="text-red-600 hover:text-red-800 flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Education */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">Education</h2>
                <button
                  onClick={addEducation}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                >
                  <Plus size={16} /> Add
                </button>
              </div>
              {resume.education.map((edu) => (
                <div key={edu.id} className="mb-4 p-4 border border-gray-200 rounded-lg">
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Degree"
                      value={edu.degree}
                      onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      placeholder="School"
                      value={edu.school}
                      onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <input
                      type="text"
                      placeholder="Graduation Date"
                      value={edu.graduationDate}
                      onChange={(e) => updateEducation(edu.id, 'graduationDate', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                      onClick={() => deleteEducation(edu.id)}
                      className="text-red-600 hover:text-red-800 flex items-center gap-1"
                    >
                      <Trash2 size={16} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Skills */}
            <div>
              <h2 className="text-xl font-bold text-gray-800 mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2 mb-3">
                {resume.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full flex items-center gap-2"
                  >
                    {skill}
                    <button onClick={() => deleteSkill(skill)} className="hover:text-indigo-600">
                      ×
                    </button>
                  </span>
                ))}
              </div>
              <input
                type="text"
                placeholder="Add skill (press Enter)"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addSkill(e.target.value);
                    e.target.value = '';
                  }
                }}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          {/* Preview Panel */}
          <div className="bg-white rounded-lg shadow-lg p-8 max-h-[800px] overflow-y-auto">
            <div className="mb-4 flex justify-between items-center">
              <h2 className="text-xl font-bold text-gray-800">Preview</h2>
              <button
                onClick={downloadResume}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                <Download size={16} /> Download
              </button>
            </div>
            <div id="resume-preview" className="space-y-6 font-serif">
              <div className="text-center border-b-2 border-gray-300 pb-4">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  {resume.personal.name || 'Your Name'}
                </h1>
                <div className="text-sm text-gray-600 space-x-3">
                  {resume.personal.email && <span>{resume.personal.email}</span>}
                  {resume.personal.phone && <span>• {resume.personal.phone}</span>}
                  {resume.personal.location && <span>• {resume.personal.location}</span>}
                </div>
              </div>

              {resume.personal.summary && (
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase border-b border-gray-300">
                    Professional Summary
                  </h2>
                  <p className="text-gray-700 text-sm leading-relaxed">{resume.personal.summary}</p>
                </div>
              )}

              {resume.experience.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-3 uppercase border-b border-gray-300">
                    Experience
                  </h2>
                  {resume.experience.map((exp) => (
                    <div key={exp.id} className="mb-4">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-bold text-gray-900">{exp.title}</h3>
                        <span className="text-sm text-gray-600">
                          {exp.startDate} - {exp.endDate}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 mb-1">{exp.company}</p>
                      <p className="text-sm text-gray-700 whitespace-pre-line">{exp.description}</p>
                    </div>
                  ))}
                </div>
              )}

              {resume.education.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-3 uppercase border-b border-gray-300">
                    Education
                  </h2>
                  {resume.education.map((edu) => (
                    <div key={edu.id} className="mb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-gray-900">{edu.degree}</h3>
                          <p className="text-sm text-gray-700">{edu.school}</p>
                        </div>
                        <span className="text-sm text-gray-600">{edu.graduationDate}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {resume.skills.length > 0 && (
                <div>
                  <h2 className="text-lg font-bold text-gray-800 mb-2 uppercase border-b border-gray-300">
                    Skills
                  </h2>
                  <p className="text-sm text-gray-700">{resume.skills.join(' • ')}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}