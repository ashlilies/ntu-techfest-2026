import { useState } from 'react';
import { Plus, Upload, X, Award, GraduationCap, CheckCircle2 } from 'lucide-react';

export interface Qualification {
  id: string;
  type: 'education' | 'certification' | 'skill';
  title: string;
  institution?: string;
  year?: string;
  proofFile?: string;
  verified: boolean;
}

interface QualificationsFormProps {
  qualifications: Qualification[];
  onAddQualification: (qualification: Omit<Qualification, 'id'>) => void;
  onRemoveQualification: (id: string) => void;
}

export function QualificationsForm({ 
  qualifications, 
  onAddQualification, 
  onRemoveQualification 
}: QualificationsFormProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    type: 'education' as 'education' | 'certification' | 'skill',
    title: '',
    institution: '',
    year: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddQualification({
      ...formData,
      proofFile: 'uploaded_file.pdf',
      verified: false,
    });
    setFormData({
      type: 'education',
      title: '',
      institution: '',
      year: '',
    });
    setShowForm(false);
  };

  const getIcon = (type: Qualification['type']) => {
    switch (type) {
      case 'education':
        return GraduationCap;
      case 'certification':
        return Award;
      case 'skill':
        return CheckCircle2;
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-lg text-gray-900">Your Qualifications</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#C4B5FD] to-[#A5D8D8] text-white rounded-lg hover:shadow-md transition-all duration-300 font-medium text-sm"
        >
          <Plus className="w-4 h-4" />
          Add New
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
          <div className="grid gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Type
              </label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as any })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C4B5FD] focus:border-transparent outline-none"
              >
                <option value="education">Education</option>
                <option value="certification">Certification</option>
                <option value="skill">Skill</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="e.g., Bachelor of Computer Science"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C4B5FD] focus:border-transparent outline-none"
              />
            </div>

            {formData.type !== 'skill' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Institution
                  </label>
                  <input
                    type="text"
                    value={formData.institution}
                    onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                    placeholder="Institution name"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C4B5FD] focus:border-transparent outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Year
                  </label>
                  <input
                    type="text"
                    value={formData.year}
                    onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                    placeholder="2023"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#C4B5FD] focus:border-transparent outline-none"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Proof
              </label>
              <div className="flex items-center justify-center w-full">
                <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-white hover:bg-gray-50">
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-8 h-8 mb-2 text-gray-400" />
                    <p className="mb-2 text-sm text-gray-500">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PDF, PNG, JPG (MAX. 10MB)</p>
                  </div>
                  <input type="file" className="hidden" accept=".pdf,.png,.jpg,.jpeg" />
                </label>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 px-4 py-2 bg-gradient-to-r from-[#C4B5FD] to-[#A5D8D8] text-white rounded-lg hover:shadow-md transition-all duration-300 font-medium"
              >
                Add Qualification
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Qualifications List */}
      <div className="space-y-3">
        {qualifications.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <GraduationCap className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p>No qualifications added yet</p>
            <p className="text-sm">Add your education, certifications, and skills</p>
          </div>
        ) : (
          qualifications.map((qual) => {
            const Icon = getIcon(qual.type);
            return (
              <div
                key={qual.id}
                className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-[#C4B5FD] transition-colors"
              >
                <div className="w-10 h-10 bg-gradient-to-br from-[#C4B5FD] to-[#A5D8D8] rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">{qual.title}</h4>
                    {qual.verified && (
                      <CheckCircle2 className="w-4 h-4 text-green-500" />
                    )}
                  </div>
                  {(qual.institution || qual.year) && (
                    <p className="text-sm text-gray-600">
                      {qual.institution} {qual.year && `• ${qual.year}`}
                    </p>
                  )}
                  {qual.proofFile && (
                    <p className="text-xs text-gray-500 mt-1">
                      📎 {qual.proofFile}
                    </p>
                  )}
                </div>
                <button
                  onClick={() => onRemoveQualification(qual.id)}
                  className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  <X className="w-4 h-4 text-gray-400" />
                </button>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
